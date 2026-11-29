// Reenvía pedidos de Stripe (modo prueba) a tu webhook local, sin
// necesitar el CLI de Stripe. Uso: npm run stripe:forward
// Deja esto corriendo en una terminal aparte mientras pruebas pedidos con
// `npm run dev` abierto en otra.

import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";
import Stripe from "stripe";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function loadEnvLocal() {
    const envPath = path.join(__dirname, "..", ".env.local");
    const content = fs.readFileSync(envPath, "utf8");

    for (const line of content.split("\n")) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) continue;

        const equalsIndex = trimmed.indexOf("=");
        if (equalsIndex === -1) continue;

        const key = trimmed.slice(0, equalsIndex).trim();
        const value = trimmed.slice(equalsIndex + 1).trim();

        if (!process.env[key]) {
            process.env[key] = value;
        }
    }
}

loadEnvLocal();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
const target = "http://localhost:3000/api/webhooks/stripe";

if (!process.env.STRIPE_SECRET_KEY || !webhookSecret) {
    console.error(
        "Faltan STRIPE_SECRET_KEY o STRIPE_WEBHOOK_SECRET en .env.local"
    );
    process.exit(1);
}

if (!process.env.STRIPE_SECRET_KEY.startsWith("sk_test_")) {
    console.error(
        "Este script solo funciona con claves de prueba (sk_test_). No lo uses con claves reales."
    );
    process.exit(1);
}

function signPayload(payload, secret) {
    const timestamp = Math.floor(Date.now() / 1000);
    const signature = crypto
        .createHmac("sha256", secret)
        .update(`${timestamp}.${payload}`, "utf8")
        .digest("hex");
    return `t=${timestamp},v1=${signature}`;
}

const seen = new Set();
let firstRun = true;

async function poll() {
    const events = await stripe.events.list({
        type: "checkout.session.completed",
        limit: 10,
    });

    for (const event of events.data.reverse()) {
        if (seen.has(event.id)) continue;
        seen.add(event.id);

        // En la primera pasada solo memorizamos lo que ya existía;
        // no reenviamos pedidos viejos, solo los nuevos a partir de ahora.
        if (firstRun) continue;

        const payload = JSON.stringify(event);
        const signatureHeader = signPayload(payload, webhookSecret);

        console.log(`\nPedido detectado (${event.id}), reenviando...`);

        try {
            const response = await fetch(target, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Stripe-Signature": signatureHeader,
                },
                body: payload,
            });
            console.log(`  -> respuesta del servidor: ${response.status}`);
        } catch (err) {
            console.error("  -> error reenviando:", err.message);
        }
    }

    firstRun = false;
}

console.log(`Escuchando pedidos de Stripe (modo prueba)...`);
console.log(`Reenviando a: ${target}`);
console.log(`Deja esta ventana abierta y haz tu pedido de prueba.\n`);

poll().catch((err) => console.error("Error consultando Stripe:", err.message));
setInterval(() => {
    poll().catch((err) => console.error("Error consultando Stripe:", err.message));
}, 4000);
