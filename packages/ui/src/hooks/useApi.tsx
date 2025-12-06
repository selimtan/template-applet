import { useApplet } from '@appconda/react'
import { useState } from 'react'
//import { useError } from '@/store/context/ErrorContext'

export default (apiFunc: any) => {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setApiError] = useState(null)
    //const { setError, handleError } = useError()

    const { client } = useApplet();

    const request = async (...args: any) => {
        setLoading(true)
        try {
            const result = await apiFunc(client, ...args)
            setData(result.data)
            // setError(null)
            setApiError(null)
        } catch (err) {
            //handleError(err || 'Unexpected Error!')
            setApiError(err as any || 'Unexpected Error!')
        } finally {
            setLoading(false)
        }
    }

    return {
        error,
        data,
        loading,
        request
    }
}
