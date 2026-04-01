# 🌿 NatureMama Heritage — Deployment Guide

This guide walks you through every step to get your website live and fully functional, including order emails and order storage. No prior AWS experience is required.

---

## 📋 What You'll Set Up

| Component | Purpose |
|---|---|
| **React Website** | Your NatureMama Heritage e-commerce site |
| **CloudFormation Stack** | Automatically creates the API, database, and email service |
| **Amazon SES** | Sends beautiful order confirmation emails |
| **DynamoDB** | Stores every order with its details |
| **Lambda + API Gateway** | Processes orders when customers click "Place Order" |
| **Amplify Hosting** | Hosts your website on the internet |

---

## Prerequisites

- An **AWS Account** (create one at https://aws.amazon.com)
- **Node.js v18+** installed (download at https://nodejs.org)
- A **verified email address** you want to use as the sender for order confirmations

---

## Step 1 — Deploy the Backend (CloudFormation)

This single step creates your API, database, Lambda function, and all permissions automatically.

1. Open the **AWS Console**: https://console.aws.amazon.com
2. Make sure you are in the **US East (N. Virginia) / us-east-1** region (top-right dropdown)
3. Go to **CloudFormation** (search for it in the top search bar)
4. Click **"Create stack"** → **"With new resources (standard)"**
5. Select **"Upload a template file"**
6. Click **"Choose file"** and select the file:
   ```
   infrastructure/cloudformation.yaml
   ```
7. Click **Next**
8. Fill in the form:
   - **Stack name**: `NatureMamaOrders`
   - **SenderEmail**: Enter the email address you want to send order confirmations from (e.g., `orders@naturemamaheritage.com`)
   - **StageName**: Leave as `prod`
9. Click **Next** → **Next**
10. At the bottom, **check the box** that says:
    > ☑ I acknowledge that AWS CloudFormation might create IAM resources with custom names.
11. Click **"Submit"**
12. Wait 2–3 minutes until the status shows **CREATE_COMPLETE** ✅

### Get Your API URL

1. In the CloudFormation console, click on your stack **NatureMamaOrders**
2. Go to the **"Outputs"** tab
3. Copy the value next to **ApiUrl** — it looks like:
   ```
   https://abc123xyz.execute-api.us-east-1.amazonaws.com/prod
   ```
4. **Save this URL** — you'll need it in Step 3

---

## Step 2 — Verify Your Email in Amazon SES

Amazon SES requires you to verify the email address that will send order confirmations.

> ⚠️ **Important**: By default, SES is in **Sandbox mode**, which means you can only send emails to verified email addresses. This is fine for testing. To send to any customer, you'll need to request production access (see Step 2b).

### Step 2a — Verify Sender Email

1. Go to **Amazon SES** in the AWS Console: https://console.aws.amazon.com/ses/
2. Make sure you are in **us-east-1** region
3. In the left menu, click **"Verified identities"**
4. Click **"Create identity"**
5. Select **"Email address"**
6. Enter the same email you used in Step 1 (e.g., `orders@naturemamaheritage.com`)
7. Click **"Create identity"**
8. **Check your inbox** — you'll receive a verification email from AWS
9. **Click the verification link** in that email
10. Back in the SES console, the status should show **Verified** ✅

### Step 2b — (For Production) Request SES Production Access

While in Sandbox mode, you can only send to verified emails. To send to real customers:

1. In the SES console, click **"Account dashboard"** in the left menu
2. Click **"Request production access"**
3. Fill in the form:
   - **Mail type**: Transactional
   - **Website URL**: Your website URL
   - **Use case description**: "We send order confirmation emails to customers who purchase food supplements on our e-commerce website."
4. Submit the request — AWS typically approves within 24 hours

### For Testing (Sandbox Mode)

To test before getting production access, also verify the **recipient** email:
1. Repeat Step 2a with your personal email (the one you'll use to place test orders)

---

## Step 3 — Configure Your Website

1. Open the file **`.env`** in the root of your project
2. Update these values:

```env
# Paste the API URL you copied from Step 1
VITE_API_URL=https://abc123xyz.execute-api.us-east-1.amazonaws.com/prod

# The verified sender email from Step 2
VITE_SENDER_EMAIL=orders@naturemamaheritage.com

# The name shown in the "From" field of emails
VITE_SENDER_NAME=NatureMama Heritage
```

3. **Save the file**

---

## Step 4 — Run the Website Locally (Test)

1. Open a terminal in the project folder
2. Install dependencies (first time only):
   ```bash
   cd naturemama_webiste
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser at **http://localhost:5173**
5. Test the full flow:
   - Browse products → Add items to cart → Go to cart
   - Fill in the order form → Click "Place Order"
   - Check your email for the confirmation ✉️

---

## Step 5 — Deploy to AWS Amplify (Go Live)

### Option A — Via the Amplify Console (Recommended)

1. Push your code to a **GitHub** (or GitLab/Bitbucket) repository
2. Go to **AWS Amplify** in the console: https://console.aws.amazon.com/amplify/
3. Click **"New app"** → **"Host web app"**
4. Select your Git provider and authorize access
5. Select your repository and branch (e.g., `main`)
6. Amplify will auto-detect it's a Vite/React app
7. In **"Advanced settings"** → **"Environment variables"**, add:
   | Variable | Value |
   |---|---|
   | `VITE_API_URL` | Your API URL from Step 1 |
   | `VITE_SENDER_EMAIL` | Your verified sender email |
   | `VITE_SENDER_NAME` | `NatureMama Heritage` |
8. Click **"Save and deploy"**
9. Wait for the build to complete — Amplify gives you a URL like:
   ```
   https://main.d1234abcdef.amplifyapp.com
   ```

### Option B — Manual Deploy

1. Build the production files:
   ```bash
   npm run build
   ```
2. This creates a `dist/` folder
3. In the Amplify console, choose **"Deploy without Git provider"**
4. Drag and drop the `dist/` folder
5. Your site is live! 🎉

---

## Step 6 — View Orders in DynamoDB

To see all orders placed by customers:

1. Go to **DynamoDB** in the AWS Console: https://console.aws.amazon.com/dynamodb/
2. Make sure you are in **us-east-1**
3. Click **"Tables"** in the left menu
4. Click on **"NatureMamaOrders"**
5. Click the **"Explore table items"** button
6. You'll see all orders with:
   - Order number (key)
   - Customer name, email, phone, address
   - Products ordered with quantities and prices
   - Subtotal, shipping, total
   - Order date and status

---

## 🔧 Troubleshooting

### "Unable to place order" error on the website
- **Check your `.env` file** — make sure `VITE_API_URL` is correct and ends with `/prod`
- **Restart the dev server** after changing `.env` (`Ctrl+C` then `npm run dev`)
- Open browser DevTools (F12) → Console tab to see detailed errors

### Email not received
- Check your **spam/junk folder**
- Make sure the sender email is **verified** in SES (Step 2)
- If in Sandbox mode, the **recipient** email must also be verified
- Check the Lambda logs: CloudWatch → Log groups → `/aws/lambda/NatureMamaOrderHandler`

### CloudFormation stack failed
- Go to the **"Events"** tab of your stack to see which resource failed
- Common issue: the stack name `NatureMamaOrders` already exists → delete the old one first
- Common issue: the role name `NatureMamaOrderLambdaRole` already exists → delete the old stack first

### CORS errors in the browser console
- This is handled automatically by the Lambda function
- If you still see CORS errors, make sure you're calling the correct API URL

---

## 📁 File Reference

| File | Purpose |
|---|---|
| `.env` | Your configuration (API URL, sender email) |
| `infrastructure/cloudformation.yaml` | Creates all AWS resources in one click |
| `src/pages/Cart.jsx` | Shopping cart with order form and validation |
| `src/context/CartContext.jsx` | Cart state management (add/remove/update items) |
| `src/data/siteData.js` | All product data, testimonials, timeline, etc. |

---

## 💰 Cost Estimate

For a small e-commerce site, the monthly AWS cost is minimal:

| Service | Estimated Cost |
|---|---|
| **Amplify Hosting** | Free tier: 1,000 build minutes/month |
| **Lambda** | Free tier: 1M requests/month |
| **API Gateway** | Free tier: 1M calls/month (12 months) |
| **DynamoDB** | Free tier: 25GB storage, 25 read/write units |
| **SES** | $0.10 per 1,000 emails |

**Total for a new site: ~$0/month** (within free tier for the first 12 months)

For detailed pricing: https://calculator.aws

---

## ✅ Checklist

- [ ] CloudFormation stack deployed (Step 1)
- [ ] Sender email verified in SES (Step 2)
- [ ] `.env` file configured with API URL (Step 3)
- [ ] Local test successful — order placed and email received (Step 4)
- [ ] Website deployed to Amplify (Step 5)
- [ ] Orders visible in DynamoDB (Step 6)
- [ ] (Optional) SES production access requested (Step 2b)

---

*NatureMama Heritage — The power of nature for your well-being.* 🌿
