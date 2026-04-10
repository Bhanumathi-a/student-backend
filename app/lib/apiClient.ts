const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"

class ApiClient {
    private baseUrl: string
    constructor() {
        this.baseUrl = API_BASE_URL
    }
    async request(endpoint: string, options: RequestInit = {}) {
        const url = `${this.baseUrl}${endpoint}`
        const config: RequestInit = {
            headers: {
                "Content-Type": "application/json",
                ...options.headers
            },
            credentials: "include", //important for coockies,
            ...options
        }
        const response = await fetch(url, config)

        // handle 401
        if (response.status === 401) {
            return null
        }
        if (!response.ok) {
            const error = await response
                .json()
                .catch(() => ({ error: "Network error" }))
            throw new Error(error.error || "Request failed")

        }
    }
    // auth method
    async register(userData: unknown) {
        return this.request("/api/auth/register", {
            method: "POST",
            body: JSON.stringify(userData)
        })
    }
    async login(email: string, password: string) {
        return this.request("/api/auth/login", {
            method: "POST",
            body: JSON.stringify({ email, password })
        })
    }
    async logout() {
        return this.request("/api/auth/logout", {
            method: "POST"
        })
    }
    async getCurrentUser() {
        return this.request("/api/auth/me")
    }
    // user method
    async getUsers() {
        return this.request("/api/user ")
    }
    //admin method
    async updateUserRole(userId: string, role: string) {
        return this.request(`/api/user/${userId}/role `, {
            method: "PATCH",
            body: JSON.stringify({ role })
        })
    }
    async assignStudentToClass(userId: string, classId: string) {
        return this.request(`/api/user/${userId}/class `, {
            method: "PATCH",
            body: JSON.stringify({ classId })
        })
    }
}

export const apiClient = new ApiClient