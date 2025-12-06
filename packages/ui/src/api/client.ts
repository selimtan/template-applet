import { baseURL } from '@/store/constant'
import { AppletId } from "../appletId.js";
import axios from 'axios'

const apiClient = axios.create({
    baseURL: `${baseURL}/api/v1/applet/${AppletId}`,
    headers: {
        'Content-type': 'application/json',
        'x-request-from': 'internal',
        'x-tenant': 'cmhhs7qqa0001qco9u94t6o5d'
    },
    withCredentials: true
})

apiClient.interceptors.response.use(
    function (response) {
        return response
    },
    async (error) => {
        return Promise.reject(error)
    }
)

export default apiClient
