//import client from './client'

import { AxiosInstance } from "axios"

const getVersion = (client: AxiosInstance) => client.get(`/version`)


export default {
    getVersion
}
