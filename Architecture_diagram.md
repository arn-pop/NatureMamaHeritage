# 🌿 NatureMama Heritage — Architecture Diagram

## Overview

The NatureMama Heritage e-commerce platform uses a **serverless architecture** on AWS, ensuring low cost, automatic scaling, and zero server management.

---

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              CUSTOMER BROWSER                               │
│                                                                             │
│   ┌─────────────────────────────────────────────────────────────────────┐   │
│   │                    NatureMama Heritage Website                      │   │
│   │                                                                     │   │
│   │   ┌──────────┐  ┌──────────┐  ┌──────────────┐  ┌──────────────┐  │   │
│   │   │   Home   │  │ History  │  │   Products   │  │ Commitments  │  │   │
│   │   └──────────┘  └──────────┘  └──────┬───────┘  └──────────────┘  │   │
│   │                                      │ Add to Cart                 │   │
│   │                               ┌──────▼───────┐                     │   │
│   │                               │ Shopping Cart │                     │   │
│   │                               │  + Checkout   │                     │   │
│   │                               └──────┬───────┘                     │   │
│   └──────────────────────────────────────┼─────────────────────────────┘   │
│                                          │                                  │
└──────────────────────────────────────────┼──────────────────────────────────┘
                                           │
                                           │ HTTPS POST /orders
                                           │ (JSON payload)
                                           ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                              AWS CLOUD (us-east-1)                           │
│                                                                              │
│   ┌──────────────────────────────────────────────────────────────────────┐   │
│   │                        AWS AMPLIFY HOSTING                           │   │
│   │                                                                      │   │
│   │   Hosts the React website (static files: HTML, CSS, JS, images)      │   │
│   │   Auto-builds from Git repository on every push                      │   │
│   │   Custom domain support + HTTPS                                      │   │
│   └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│   ┌──────────────────────────────────────────────────────────────────────┐   │
│   │                     API GATEWAY (REST API)                           │   │
│   │                                                                      │   │
│   │   Endpoint: https://xxx.execute-api.us-east-1.amazonaws.com/prod     │   │
│   │                                                                      │   │
│   │   POST /orders  ──────►  Lambda (order processing)                   │   │
│   │   OPTIONS /orders ────►  Lambda (CORS preflight)                     │   │
│   └──────────────────────────────┬───────────────────────────────────────┘   │
│                                  │                                           │
│                                  ▼                                           │
│   ┌──────────────────────────────────────────────────────────────────────┐   │
│   │                    AWS LAMBDA (Node.js 20.x)                         │   │
│   │                    "NatureMamaOrderHandler"                          │   │
│   │                                                                      │   │
│   │   1. Validates the order payload                                     │   │
│   │   2. Saves order to DynamoDB                                         │   │
│   │   3. Generates branded HTML email                                    │   │
│   │   4. Sends confirmation email via SES                                │   │
│   │   5. Returns success/error to the website                            │   │
│   └──────────┬───────────────────────────────────┬───────────────────────┘   │
│              │                                   │                           │
│              ▼                                   ▼                           │
│   ┌─────────────────────┐             ┌─────────────────────┐               │
│   │   AMAZON DYNAMODB   │             │    AMAZON SES       │               │
│   │                     │             │                     │               │
│   │  Table:             │             │  Sends branded      │               │
│   │  NatureMamaOrders   │             │  HTML confirmation  │               │
│   │                     │             │  emails to          │               │
│   │  Key: orderNumber   │             │  customers          │               │
│   │                     │             │                     │               │
│   │  Stores:            │             │  From:              │               │
│   │  - Customer info    │             │  orders@naturemama  │               │
│   │  - Items & prices   │             │  heritage.com       │               │
│   │  - Order totals     │             │                     │               │
│   │  - Timestamps       │             │                     │               │
│   └─────────────────────┘             └──────────┬──────────┘               │
│                                                  │                           │
│   ┌──────────────────────────────────────────────────────────────────────┐   │
│   │                      AWS CLOUDWATCH LOGS                             │   │
│   │                                                                      │   │
│   │   Logs all Lambda executions for debugging and monitoring            │   │
│   └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│   ┌──────────────────────────────────────────────────────────────────────┐   │
│   │                      AWS IAM                                         │   │
│   │                                                                      │   │
│   │   Role: NatureMamaOrderLambdaRole                                    │   │
│   │   Permissions: DynamoDB write, SES send, CloudWatch logs             │   │
│   └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
                                           │
                                           │ Email (SMTP)
                                           ▼
                                  ┌─────────────────┐
                                  │   CUSTOMER       │
                                  │   INBOX          │
                                  │                  │
                                  │  📧 Order        │
                                  │  Confirmation    │
                                  │  (branded HTML)  │
                                  └─────────────────┘
```

---

## Data Flow — Order Placement

```
┌──────────┐     ┌─────────────┐     ┌────────┐     ┌──────────┐     ┌─────┐
│ Customer │────►│ API Gateway │────►│ Lambda │────►│ DynamoDB │     │ SES │
│ Browser  │     │ POST /orders│     │        │────►│          │     │     │
└──────────┘     └─────────────┘     │        │     └──────────┘     │     │
                                     │        │────────────────────►│     │
                                     └───┬────┘                     └──┬──┘
                                         │                             │
                                         │ 200 OK                     │ Email
                                         ▼                             ▼
                                  ┌──────────┐                 ┌──────────┐
                                  │ Customer │                 │ Customer │
                                  │ sees     │                 │ receives │
                                  │ success  │                 │ email    │
                                  └──────────┘                 └──────────┘
```

### Step-by-Step Flow

1. **Customer** browses products and adds items to the cart
2. **Customer** fills in the delivery form (name, email, address, phone)
3. **Website** validates email and phone format client-side
4. **Website** sends a `POST /orders` request to **API Gateway**
5. **API Gateway** routes the request to the **Lambda** function
6. **Lambda** validates the order payload
7. **Lambda** saves the complete order to **DynamoDB** (table: `NatureMamaOrders`)
8. **Lambda** generates a branded HTML email matching the website design
9. **Lambda** sends the email via **Amazon SES** to the customer
10. **Lambda** returns a success response to the website
11. **Website** shows the order confirmation page with the order number
12. **Customer** receives the confirmation email in their inbox

---

## Mermaid Diagram

You can paste this into any Mermaid-compatible viewer (GitHub, Notion, https://mermaid.live):

```mermaid
graph TB
    subgraph "Customer Browser"
        A[NatureMama Heritage Website<br/>React + Vite] --> B[Shopping Cart<br/>+ Checkout Form]
    end

    subgraph "AWS Cloud — us-east-1"
        subgraph "Hosting"
            C[AWS Amplify<br/>Static Website Hosting]
        end

        subgraph "Backend — Created by CloudFormation"
            D[API Gateway<br/>REST API<br/>POST /orders]
            E[AWS Lambda<br/>Node.js 20.x<br/>NatureMamaOrderHandler]
            F[(Amazon DynamoDB<br/>NatureMamaOrders<br/>Key: orderNumber)]
            G[Amazon SES<br/>Email Service]
            H[CloudWatch Logs]
            I[IAM Role<br/>NatureMamaOrderLambdaRole]
        end
    end

    J[📧 Customer Inbox<br/>Order Confirmation Email]

    B -->|HTTPS POST /orders| D
    D -->|Invoke| E
    E -->|PutItem| F
    E -->|SendEmail| G
    E -->|Logs| H
    I -.->|Permissions| E
    G -->|SMTP| J
    C -->|Serves| A

    style A fill:#7A9E7E,color:#fff
    style B fill:#8B6F47,color:#fff
    style C fill:#FF9900,color:#fff
    style D fill:#FF9900,color:#fff
    style E fill:#FF9900,color:#fff
    style F fill:#3B48CC,color:#fff
    style G fill:#DD344C,color:#fff
    style J fill:#4A6741,color:#fff
```

---

## AWS Resources Created by CloudFormation

| Resource | AWS Service | Name | Purpose |
|---|---|---|---|
| REST API | API Gateway | `NatureMamaOrderAPI` | Receives order requests from the website |
| Function | Lambda | `NatureMamaOrderHandler` | Processes orders, saves to DB, sends emails |
| Table | DynamoDB | `NatureMamaOrders` | Stores all order data (key: `orderNumber`) |
| Role | IAM | `NatureMamaOrderLambdaRole` | Grants Lambda access to DynamoDB, SES, CloudWatch |
| Hosting | Amplify | *(manual setup)* | Hosts the React website |
| Email | SES | *(manual verification)* | Sends order confirmation emails |

---

## DynamoDB Table Schema

**Table**: `NatureMamaOrders`

| Attribute | Type | Description |
|---|---|---|
| `orderNumber` | String (PK) | Unique order ID (e.g., `NM-M5A2B3C-X7Y9`) |
| `createdAt` | String | ISO 8601 timestamp |
| `customerName` | String | Full name |
| `customerEmail` | String | Email address |
| `customerPhone` | String | Phone number |
| `customerStreet` | String | Street and house number |
| `customerZip` | String | Postal code |
| `customerCity` | String | City |
| `items` | List | Array of ordered products (name, price, qty, category) |
| `subtotal` | Number | Subtotal before shipping |
| `shipping` | Number | Shipping cost (0 if order ≥ €50) |
| `total` | Number | Grand total |
| `status` | String | Order status (`confirmed`) |

---

## Security

- **IAM Least Privilege**: Lambda role only has access to the specific DynamoDB table and the verified SES sender email
- **CORS**: API Gateway + Lambda handle CORS headers for browser security
- **Input Validation**: Client-side (email/phone regex) + server-side (required fields check)
- **HTTPS**: All communication is encrypted (Amplify + API Gateway enforce HTTPS)
- **SES Sender Restriction**: Lambda can only send from the verified sender email address

---

*NatureMama Heritage — The power of nature for your well-being.* 🌿
