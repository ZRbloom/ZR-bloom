export function isAdminEmail(email: string | null | undefined) {
    const adminEmails = (process.env.ADMIN_EMAILS ?? "")
        .split(",")
        .map((adminEmail) => adminEmail.trim().toLowerCase())
        .filter(Boolean);

    return !!email && adminEmails.includes(email.toLowerCase());
}
