import type { Metadata } from "next";
import LegalPage from "@/components/ui/LegalPage";

export const metadata: Metadata = { title: "Política de privacidad" };

export default function PrivacidadPage() {
    return (
        <LegalPage title="Política de privacidad">
            <p>
                En ZR Bloom nos tomamos en serio la protección de tus datos
                personales, de acuerdo con el Reglamento General de
                Protección de Datos (RGPD) y la Ley Orgánica de Protección de
                Datos (LOPDGDD).
            </p>

            <h2>Responsable del tratamiento</h2>
            <ul>
                <li>Responsable: [Nombre completo o razón social]</li>
                <li>NIF/CIF: [NIF/CIF]</li>
                <li>Dirección: [Dirección fiscal completa]</li>
                <li>Email: 97zairaruiz@gmail.com</li>
            </ul>

            <h2>¿Qué datos recogemos?</h2>
            <p>
                Cuando realizas una compra, recogemos: nombre, email,
                teléfono y dirección de envío. Estos datos se recogen a
                través de nuestra pasarela de pago (Stripe) durante el
                proceso de compra.
            </p>

            <h2>¿Para qué usamos tus datos?</h2>
            <ul>
                <li>Gestionar y enviar tu pedido.</li>
                <li>Enviarte el email de confirmación de compra.</li>
                <li>Atender consultas o incidencias relacionadas con tu pedido.</li>
            </ul>

            <h2>¿Cuál es la base legal?</h2>
            <p>
                Tratamos tus datos porque son necesarios para ejecutar el
                contrato de compra que realizas con nosotros (artículo
                6.1.b del RGPD) y para cumplir nuestras obligaciones legales
                fiscales y contables (artículo 6.1.c del RGPD). No usamos tus
                datos para enviarte publicidad.
            </p>

            <h2>¿Con quién compartimos tus datos?</h2>
            <p>
                Tus datos de pago se procesan directamente por{" "}
                <a
                    href="https://stripe.com/es/privacy"
                    className="text-violet-500 underline"
                >
                    Stripe
                </a>
                , que actúa como encargado del tratamiento y cumple con los
                estándares de seguridad exigidos (PCI-DSS). Nosotros no
                almacenamos los datos de tu tarjeta en ningún momento.
                Además, para gestionar los pedidos usamos estos proveedores,
                que actúan como encargados del tratamiento:
            </p>
            <ul>
                <li>Supabase: almacenamiento de la información de pedidos y clientes.</li>
                <li>Google (Gmail): envío de los emails de confirmación del pedido.</li>
                <li>
                    Telegram: aviso interno de nuevos pedidos, que incluye los
                    datos de envío necesarios para preparar el paquete.
                </li>
            </ul>
            <p>
                Algunos de estos proveedores pueden tratar datos fuera del
                Espacio Económico Europeo. En esos casos, las transferencias
                se amparan en las cláusulas contractuales tipo aprobadas por
                la Comisión Europea u otras garantías adecuadas. Nunca
                vendemos ni cedemos tus datos a terceros con fines
                comerciales.
            </p>

            <h2>¿Cuánto tiempo conservamos tus datos?</h2>
            <p>
                Conservamos tus datos mientras exista una relación comercial
                contigo y, posteriormente, durante los plazos legalmente
                exigidos para el cumplimiento de obligaciones fiscales y
                contables.
            </p>

            <h2>Tus derechos</h2>
            <p>
                Puedes ejercer tus derechos de acceso, rectificación,
                supresión, oposición, limitación y portabilidad escribiendo a
                97zairaruiz@gmail.com.
            </p>
            <p>
                Si consideras que no hemos tratado tus datos correctamente,
                puedes presentar una reclamación ante la{" "}
                <a
                    href="https://www.aepd.es"
                    className="text-violet-500 underline"
                >
                    Agencia Española de Protección de Datos
                </a>
                .
            </p>
        </LegalPage>
    );
}
