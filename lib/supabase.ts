import { createClient } from "@supabase/supabase-js";

// Se crea en cada petición: en Cloudflare Workers no se puede reutilizar
// una conexión entre peticiones, y así el build no necesita las claves.
export function getSupabaseAdmin() {
    return createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!,
        {
            auth: {
                persistSession: false,
            },
        }
    );
}
