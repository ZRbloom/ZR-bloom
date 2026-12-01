// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore `.open-next/worker.js` se genera al hacer el build de OpenNext
import { default as handler } from "./.open-next/worker.js";

type Env = {
    NEXT_PUBLIC_SUPABASE_URL?: string;
    SUPABASE_SERVICE_ROLE_KEY?: string;
};

// El plan gratis de Supabase pausa el proyecto tras una semana sin uso.
// Una consulta diaria lo mantiene activo aunque no entren pedidos.
async function keepSupabaseAwake(env: Env) {
    const url = env.NEXT_PUBLIC_SUPABASE_URL;
    const key = env.SUPABASE_SERVICE_ROLE_KEY;

    if (!url || !key) {
        console.error("Aviso diario a Supabase: faltan la URL o la clave.");
        return;
    }

    const headers: Record<string, string> = { apikey: key };
    if (key.startsWith("eyJ")) {
        headers.Authorization = `Bearer ${key}`;
    }

    const response = await fetch(`${url}/rest/v1/orders?select=id&limit=1`, {
        headers,
    });

    if (response.ok) {
        console.log("Aviso diario a Supabase: correcto.");
    } else {
        console.error(
            `Aviso diario a Supabase: error ${response.status}.`,
            await response.text()
        );
    }
}

const worker = {
    fetch: handler.fetch,

    async scheduled(_controller: unknown, env: Env) {
        await keepSupabaseAwake(env);
    },
};

export default worker;

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore `.open-next/worker.js` se genera al hacer el build de OpenNext
export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";
