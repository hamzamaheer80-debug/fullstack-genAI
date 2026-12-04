import { createClient } from "../../../lib/http"


const api = createClient({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:4010",
    withCredentials: true 
})

// turn server errors into a readable message for the form
const toError = (err) => new Error(err.response?.data?.message || err.response?.data?.messsage || "Something went wrong. Please try again.")

export async function register({ username, email, password }) {
    try {
        const response = await api.post('/api/auth/register', {
            username, email, password
        })
        return response.data
    } catch (err) {
        throw toError(err)
    }
}

export async function login({ email, password }) {
    try {
        const response = await api.post("/api/auth/login", {
            email, password
        })
        return response.data
    } catch (err) {
        throw toError(err)
    }
}

export async function logout() {
    try {
        const response = await api.get("/api/auth/logout")
        return response.data
    } catch (err) {
        return null
    }
}

export async function getMe() {
    try {
        const response = await api.get("/api/auth/get-me")
        return response.data
    } catch (err) {
        return { user: null }
    }
}
