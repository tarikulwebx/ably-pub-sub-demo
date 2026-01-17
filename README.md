# Ably Pub/Sub with Laravel Echo

## What I have done to get this working

### Step 1: Setup Ably App

Go to your Ably dashboard and create a new app with Pub/Sub capabilities.
![Ably App](./Screenshots/create-ably-app.png)

Get the app key.
![Ably App Key](./Screenshots/ably-app-api-key.png)

From the app settings enable Pusher protocol support.
![Pusher Protocol Support](./Screenshots/ably-pusher-protocol-support.png)

### Step 1: Setup Ably Broadcasting

On your laravel starter kit (react, inertia) install broadcasting packages by the following command:

```bash
php artisan install:broadcasting
```
