<?php

return [
    'sale_agreement' => [
        'url' => env('SALE_AGREEMENT_UPLOAD_URL', 'https://reraonline.kerala.gov.in/api/SaleAgreementUpload/push'),
        'correction_url' => env('CORRECTION_SALE_AGREEMENT_UPLOAD_URL', 'https://reraonline.kerala.gov.in/api/CorrectionSaleAgreementUpload/push'),
        'api_key' => env('SALE_AGREEMENT_UPLOAD_API_KEY'),
    ],

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Mailgun, Postmark, AWS and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */

    'mailgun' => [
        'domain' => env('MAILGUN_DOMAIN'),
        'secret' => env('MAILGUN_SECRET'),
        'endpoint' => env('MAILGUN_ENDPOINT', 'api.mailgun.net'),
        'scheme' => 'https',
    ],

    'postmark' => [
        'token' => env('POSTMARK_TOKEN'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

];
