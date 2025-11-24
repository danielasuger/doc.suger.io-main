---
title: NetSuite
---

Allow Suger to manage your NetSuite seamlessly, including customers, saleItems and salesOrders.

---

## Overview

Oracle NetSuite is a cloud-based ERP solution that helps businesses manage finance, CRM, e-commerce, and supply chain operations, providing real-time insights and streamlined processes.

By connecting Suger to your NetSuite, we can build customized automation workflow in manage of customer, saleItem and salesOrder.

## Create Integration

### NetSuite Admin Setup

Login your NetSuite account with administrator role.

**Enable suitecloud features**

Navigate to `Setup > Company > Enable Features`, under the tab of `SuiteCloud`.

- Make sure **SOAP WEB SERVICES** and **REST WEB SERVICES** are enabled in `SuiteTalk (Web Services)` section.
- Make sure **TOKEN-BASED AUTHENTICATION** is enabled in `Manage Authentication` section.

> <img src="https://imagedelivery.net/pNNvR2_tZYczcQ3leBU_1A/87ecd4a9-c398-4390-b120-dc1fd258e600/square" style={{maxWidth:"800px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

**Create new integration**

Navigate to `Setup > Integration > Manage Integration > New` to create a new integration for Suger.

- Enable **TOKEN-BASED AUTHENTICATION**.
- Disable **TBA: ISSUETOKEN ENDPOINT**, **TBA: AUTHORIZATION FLOW**.

After you click the save button, you will see the generated `Client Credentials` of the integration including **CONSUMER KEY / CLIENT ID** and **CONSUMER SECRET / CLIENT SECRET**. Keep them safely because they are only displayed one time.

> <img src="https://imagedelivery.net/pNNvR2_tZYczcQ3leBU_1A/ad50ec19-eeb8-49cd-2efc-73975ca70d00/square" style={{maxWidth:"800px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

**Create new access token**

Go to the home page, click `Manage Access Tokens` in the `Settings` card. Select the integration you created just now and create a new access token.
After you click the save button, you will see the generated **Token Id / secret** of the token. Keep them safely because they are only displayed one time.

> <img src="https://imagedelivery.net/pNNvR2_tZYczcQ3leBU_1A/7df5ab94-3406-447b-5d0c-19c4ffa9f600/square" style={{maxWidth:"400px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

### Suger Console Setup

In your [Suger Console Integration](https://console.suger.io/integration), you will see the **NetSuite** integration connection. Click the `Connect` button to create an integration with your NetSuite instance. This will open an dialog for you to input.

> <img src="https://imagedelivery.net/pNNvR2_tZYczcQ3leBU_1A/0e185e12-6f92-4f02-036e-d18c39268000/square" style={{maxWidth:"800px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

The Account ID can be find in your NetSuite admin url, for example `https://8500314-sb1.app.netsuite.com/app/center/card.nl`, `8500314-sb1` is your netsuite account id.
The Client ID and Client Secret are your netsuite integration client credentials.
The Token ID and Token Secret are your netsuite access token.

**NetSuite Sandbox**  
If you want to connect NetSuite sandbox in your test environment, you may need a test suger organization first.

Once the integration process is finished, you can proceed by clicking the `VERIFY` button. This action triggers the Suger service to test the connection to the APIs of your NetSuite instance. If everything is configured correctly, the integration status will be updated as `VERIFIED`.

## Delete Integration

The NetSuite integration can be deleted like all other integrations. Once the deletion is triggered, no time window or methods to recover.
