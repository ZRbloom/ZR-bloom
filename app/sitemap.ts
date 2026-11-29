import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
    const staticRoutes: MetadataRoute.Sitemap = [
        {
            url: siteUrl,
            changeFrequency: "weekly",
            priority: 1,
        },
    ];

    const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
        url: `${siteUrl}/product/${product.id}`,
        changeFrequency: "weekly",
        priority: 0.8,
    }));

    return [...staticRoutes, ...productRoutes];
}
