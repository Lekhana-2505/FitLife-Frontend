
const API_URL = import.meta.env.VITE_API_URL;

export async function testBackend(): Promise<string> {
    try {
        const response = await fetch(`${API_URL}/api/test`);

        if (!response.ok) {
            throw new Error("Backend connection failed");
        }

        return await response.text();
    } catch (error) {
        console.error("Backend error:", error);
        return "Unable to connect to FitLife backend";
    }
}
