---
title: Stripe
---

Allow Suger to manage your Stripe seamlessly, including customers, payments.

---

## Overview

Stripe is a popular online payment processing platform that allows businesses and individuals to accept payments over the internet. It provides a range of tools and services that simplify the process of setting up and managing online payments, including online payment gateway integration, merchant account services, and developer-friendly APIs.

By connecting Suger to your stripe, we can build customized automation workflow in manage of customer, coupon and payment.

## Create Integration

In your [Suger Console Integration](https://console.suger.io/integration), you will see the **Stripe** integration connection. Click the `Connect` button to create an integration with your stripe instance. This will open an dialog for you to input.

> <img src="https://imagedelivery.net/pNNvR2_tZYczcQ3leBU_1A/64bd41b5-77ff-4677-d741-e2eb34ed4300/square" style={{maxWidth:"800px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

The Public Key and Secret Key can be found in the stripe dashboard [apikeys](https://dashboard.stripe.com/apikeys).

> <img src="https://imagedelivery.net/pNNvR2_tZYczcQ3leBU_1A/5d6d2eb1-b677-4a84-4919-4401fef11800/square" style={{maxWidth:"800px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

### Stripe Test Mode

If you want to use stripe in your test environment with stripe test mode, use keys in stripe test mode dashboard [test apikeys](https://dashboard.stripe.com/test/apikeys).  
You may need a test suger organization to build a complete test environment. Or you can create the integration with test mode keys and then switch to live mode keys after the test is finished.

### Use Restricted Keys

You can use stripe restricted keys with specific access limits and permissions for greater security.
The Restricted key provided to the suger must have the following permissions.

- Core resources
  - Balance - Read
  - Charges - Write
  - Customers - Write
  - Customer session - Write
  - Disputes - Write
  - Events - Read
  - PaymentIntents - Write
  - PaymentMethods - Write
  - Products - Write
  - SetupIntents - Write
  - Sources - Write
- All Checkout resources - Write
- All Billing resources - Write
- All Order resources - Write
- Webhook resources
  - Webhook Endpoints-Write

> <img src="https://imagedelivery.net/pNNvR2_tZYczcQ3leBU_1A/d70eaf18-5514-4373-6492-a269d8f5c000/square" style={{maxWidth:"800px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

See more about stripe keys [stripe docs](https://docs.stripe.com/keys).

Once the integration process is finished, you can proceed by clicking the `VERIFY` button. This action triggers the Suger service to test the connection to the APIs of your stripe instance. If everything is configured correctly, the integration status will be updated as `VERIFIED`.

## Edit Integration

You can edit the integration to update the following fields:

- **Enable Entitlement End Soon Notification**: When enabled, specify the number of days (10-60) before an entitlement ends to trigger notifications. Suger will send an initial notification when Stripe Marketplace entitlements approach ending, followed by reminders every 5 days. To configure recipients, follow the [email notification configuration guide](https://doc.suger.io/get-started/email-notification#configuration) and add the scope `END_SOON.ENTITLEMENT`.

## Delete Integration

The stripe integration can be deleted like all other integrations. Once the deletion is triggered, no time window or methods to recover.
