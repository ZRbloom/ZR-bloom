import Stripe from "stripe";

// Se crea en cada petición: en Cloudflare Workers no se puede reutilizar
// una conexión entre peticiones, y así el build no necesita la clave.
// El cliente HTTP de Node se queda colgado en Workers; fetch funciona en ambos.
export function getStripe() {
    return new Stripe(process.env.STRIPE_SECRET_KEY!, {
        apiVersion: "2026-08-26.dahlia",
        httpClient: Stripe.createFetchHttpClient(),
    });
}
