export const apibaseurl = "http://127.0.0.1:8065";
export const imgurl = import.meta.env.BASE_URL;

/**
 * API CALL WRAPPER (FIXED)
 */
export async function callApi(
    reqMethod,
    apiUrl,
    jsonData = null,
    formData = null,
    responseHandler = null,
    jwtToken = ""
) {
    const headers = {};

    // If sending JSON
    if (jsonData) {
        headers["Content-Type"] = "application/json";
    }

    // JWT token support
    if (jwtToken) {
        headers["Authorization"] = `Bearer ${jwtToken}`;
    }

    // Decide request body properly
    let body = null;

    if (jsonData) {
        body = JSON.stringify(jsonData);
    } 
    else if (formData) {
        body = formData;
        // DO NOT set Content-Type for FormData
    }

    try {
        const res = await fetch(apiUrl, {
            method: reqMethod,
            headers: headers,
            body: body
        });

        const data = await res.json();

        if (!res.ok) {
            throw data;
        }

        if (responseHandler && typeof responseHandler === 'function') {
            responseHandler(data);
        }

        return data;
    } catch (err) {
        console.error("API Error:", err);
        alert(err?.detail || err?.error || "API failed");
        throw err;
    }
}