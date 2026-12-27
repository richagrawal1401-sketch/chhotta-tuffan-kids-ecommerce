// Razorpay webhook outline.
// Verify X-Razorpay-Signature with RAZORPAY_WEBHOOK_SECRET before changing
// payment_status. Make webhook processing idempotent using provider_event_id.
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
serve(async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const signature = req.headers.get("x-razorpay-signature");
  if (!signature) return new Response("Missing signature", { status: 400 });
  // TODO: Read raw request body, compute HMAC SHA256 with webhook secret,
  // compare signatures safely, then update the matching order via service role.
  return Response.json({ received: true, setup: "Webhook verification must be implemented before live use." }, { status: 501 });
});