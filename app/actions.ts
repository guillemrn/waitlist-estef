"use server";

export async function submitToMake(formData: FormData) {
    const email = formData.get("email") as string;
    const webhookUrl = process.env.MAKE_WEBHOOK_URL;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return { success: false, message: "Por favor ingresa un correo válido." };
    }

    if (!webhookUrl) {
        console.error("MAKE_WEBHOOK_URL is not defined");
        return { success: false, message: "Error de configuración. Intenta más tarde." };
    }

    try {
        const response = await fetch(webhookUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                email,
                date: new Date().toISOString(),
                source: "waitlist_page",
            }),
        });

        if (!response.ok) {
            throw new Error(`Make Webhook failed with status: ${response.status}`);
        }

        return { success: true, message: "¡Gracias! Te avisaremos pronto." };
    } catch (error) {
        console.error("Error submitting to Make:", error);
        return { success: false, message: "Hubo un error. Por favor intenta de nuevo." };
    }
}
