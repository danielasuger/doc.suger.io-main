---
title: Google Bigquery
logoUrl: https://imagedelivery.net/pNNvR2_tZYczcQ3leBU_1A/b1a2dd8c-a795-40cb-fe0f-44ae45bd0d00/public
---

 Allow Suger to query or update the data in your GCP Bigquery tables.

---

## Overview
Google BigQuery is a fully-managed, serverless, highly-scalable cloud data warehouse and analytics platform offered by Google Cloud Platform (GCP). It is designed to handle massive datasets and enable fast SQL queries using a pay-as-you-go pricing model.

By connecting Suger to your Google Bigquery, we can build customized automation workflow in usage metering, financial report, or notifications.

## Create Integration

1. [Create a service account](https://cloud.google.com/iam/service-accounts-create) in your target GCP project for bigquery service.
2. Grant necessary IAM roles to the service account. Some suggested options include:
    - Bigquery Admin
    - Bigquery User
    - Bigquery Data Viewer
3. [Create the service account key](https://cloud.google.com/iam/keys-create-delete#creating), and download the associated JSON file.
4. Store the content of the key JSON file within the Suger console integration page.
  
    > <img src="https://imagedelivery.net/pNNvR2_tZYczcQ3leBU_1A/c2a951d8-277b-49db-3256-18c8942a8b00/public" style={{maxWidth:"800px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

## Edit Integration

Editing an existing Bigquery integration is not supported. The practical way is to delete it and then re-create it from beginning.

## Delete Integration

The Bigquery integration can be deleted like all other integrations. Once the deletion is triggered, all integration info including the service account with the key will be deleted immediately & permanently from Suger. No time window or methods to recover. 

:::warning
- To completely delete the integration, please delete the service account and the key as well.
:::
