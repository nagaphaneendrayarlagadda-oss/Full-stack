export const apibaseurl = "http://localhost:8000";
export const imgurl = import.meta.env.BASE_URL;
export function callApi(reqMethod, apiUrl, jsonData, formData, responseHandler, jwtToken = "")
{
    const headers = {};
    if (jsonData) headers["Content-Type"] = "application/json";
    if (jwtToken) headers["Token"] = jwtToken;

    const options = {
        method: reqMethod,
        headers: headers,
        body: jsonData ? JSON.stringify(jsonData) : formData ? formData : undefined
    };

    fetch(apiUrl, options)
        .then(async (res) => {
            const contentType = res.headers.get('Content-Type') || '';
            let data;

            if (contentType.includes('application/json')) {
                data = await res.json();
            } else {
                const text = await res.text();
                data = { message: text || `HTTP ${res.status}`, status: res.status };
            }

            if (!res.ok && !data.message && !data.error) {
                data.message = `HTTP ${res.status}`;
            }

            responseHandler(data);
        })
        .catch((err) => {
            alert(err?.message || err || 'Network error');
        });
}