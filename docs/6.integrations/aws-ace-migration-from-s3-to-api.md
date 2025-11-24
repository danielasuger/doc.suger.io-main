---
title: AWS ACE Migration S3 to Partner Central API
unlisted: true
---

# Migration Guide: AWS ACE S3-based → Partner Central API

## Overview

This guide explains how to migrate your existing **S3-based AWS APN integration** to the **Partner Central API (ACE API)**.  
The migration ensures your integration uses the latest API-based method, providing improved stability, real-time updates, and full support for AWS ACE features.  

The migration process includes:  
- Updating IAM role permissions using AWS CloudFormation.  
- Upgrading the integration in the Suger Console.  
- Verifying the updated integration.  
- Running inbound and outbound synchronization to complete the migration.  

## 1. Prerequisites  

Before starting the migration, make sure you have:  
- An **AWS Seller Account** linked to your APN account.  
- Access to **AWS Partner Central** with an Alliance Lead or Cloud Admin role.  
- An **AWS IAM administrator** who can configure roles via CloudFormation.  
- An **existing IAM role** used for your current S3-based integration. 

:::warning  
If you don’t have an IAM administrator available, please engage your internal AWS admin team before proceeding.  
:::

## 2. Migration Steps  

### Step 1: Open Partner Central API Configuration via Console UI

1. In the **Suger Console**, go to **[Integrations](https://console.suger.io/integrations) → AWS ACE**.  
2. Click **Edit** on your existing AWS ACE integration.   
   > <img src="/img/integration/aws-ace-migtation-from-s3-to-api/edit-aws-ace-integration.png" style={{maxWidth:"300px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />
3. Click **Upgrade to Partner Central API** in the top-right corner.    
   > <img src="/img/integration/aws-ace-migtation-from-s3-to-api/upgrade-to-partner-central-api.png" style={{maxWidth:"600px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />
4. Click **Update Existing IAM Roles via CloudFormation**.  
   This will redirect you to the AWS **CloudFormation Console**.  
   > <img src="/img/integration/aws-ace-migtation-from-s3-to-api/update-existing-IAM-roles.png" style={{maxWidth:"600px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />

### Step 2: Configure Partner Central API Permissions 

1. On the redirected **CloudFormation** page, review the settings.  
   - Check the box **“I acknowledge that AWS CloudFormation might create IAM resources with custom names.”**  
   - Click **Create stack**.  
    > <img src="/img/integration/aws-ace-migtation-from-s3-to-api/create-stack.png" style={{maxWidth:"600px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />
    :::info
    By running the CloudFormation update, all required AWS managed policies are automatically attached to the existing IAM Role.  
    This ensures Suger has the correct permissions to access the ACE Partner Central API without any additional manual configuration.
    :::

2. Wait until the stack status changes to **CREATE_COMPLETE**.  
  
   > <img src="/img/integration/aws-ace-migtation-from-s3-to-api/stacks-status.png" style={{maxWidth:"600px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />
   :::info
   This indicates that the IAM role permissions have been updated successfully.
   :::

### Step 3: Verify Integration

1. Return to the **Suger Console → Integrations → AWS ACE**.
2. Click **Apply Upgrade** to update and verify the integration.

  > <img src="/img/integration/aws-ace-migtation-from-s3-to-api/apply-upgrade.png" style={{maxWidth:"600px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />

:::info
Once verified, the system will automatically create an EventBridge rule and an API destination in your AWS account to listen for APN opportunity changes.

Verification ensures that your IAM role and API connection are working correctly before moving on to data synchronization.
:::

### Step 4: Perform Data Synchronization

1. In the **Suger Console → [Co-Sell](https://console.suger.io/cosell) → AWS ACE**, click the **Inbound Sync** button to pull opportunity data from **APN** into **Suger**.

2. Go to **Integrations → AWS ACE → Operations** and wait until the inbound sync **status** changes to **Completed**. 
    :::note Duration
    _This typically takes a few minutes; the actual duration depends on the number of APN opportunities being fetched._
    :::

    > <img src="/img/integration/aws-ace-migtation-from-s3-to-api/operations.png" style={{maxWidth:"300px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />
    
    > <img src="/img/integration/aws-ace-migtation-from-s3-to-api/inbound-sync-operations.png" style={{maxWidth:"600px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />
    :::info
    This confirms the data has been synchronized successfully.
    :::
    
3. Next, return to **Co-Sell → AWS ACE** and click the **Outbound Sync** button to push data from **Suger** back to your **CRM Partner**.

4. Again, check the **Operations** page and wait until the outbound sync **status** shows **Completed**.

    :::note Duration
        _This usually takes a few minutes; the duration depends on the number of records to push and API limits._
    :::

Both **inbound** and **outbound** sync must be completed successfully to ensure data consistency between **APN** and **Suger**.
