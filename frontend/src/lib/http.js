/**
 * Tiny axios-compatible client built on the browser's fetch (saves ~15 KB of JS).
 * Supports what this app uses: get/post, baseURL, withCredentials, FormData,
 * JSON bodies, responseType "blob", and axios-style errors (error.response.data).
 */
export function createClient({ baseURL = "", withCredentials = false } = {}) {

    async function request(method, url, body, config = {}) {
        const headers = {}
        let payload

        if (body instanceof FormData) {
            payload = body // browser sets the multipart boundary itself
        } else if (body !== undefined && body !== null) {
            headers[ "Content-Type" ] = "application/json"
            payload = JSON.stringify(body)
        }

        let res
        try {
            res = await fetch(baseURL + url, {
                method,
                headers,
                body: payload,
                credentials: withCredentials ? "include" : "same-origin",
            })
        } catch (networkError) {
            const err = new Error("Network error: could not reach the server.")
            err.cause = networkError
            throw err
        }

        const isJson = (res.headers.get("content-type") || "").includes("application/json")
        let data
        if (config.responseType === "blob") {
            data = await res.blob()
        } else {
            data = isJson ? await res.json() : await res.text()
        }

        const response = { data, status: res.status, headers: res.headers }

        if (!res.ok) {
            const err = new Error((isJson && data?.message) || `Request failed with status code ${res.status}`)
            err.response = response
            throw err
        }

        return response
    }

    return {
        get: (url, config) => request("GET", url, undefined, config),
        post: (url, body, config) => request("POST", url, body, config),
    }
}
