import type { ApiRequestComponentType } from './types'
import { requestWithData, requestWithoutData } from './ApiRequests'
import { useEffect, useState } from 'react'

type Request =
  | Awaited<ReturnType<typeof requestWithoutData>>
  | Awaited<ReturnType<typeof requestWithData>>

export default function ApiResponse({ methodType, apiUrl, jsonData }: ApiRequestComponentType) {
  const [response, setResponse] = useState<Request | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function sendRequest() {
      try {
        setLoading(true)
        setError(null)

        let result: Request

        if (methodType === 'GET' || methodType === 'DELETE') {
          result = await requestWithoutData(apiUrl)
        } else {
          result = await requestWithData({
            methodType,
            apiUrl,
            data: JSON.parse(jsonData)
          })
        }

        setResponse(result)
      } catch (error) {
        setError(error instanceof Error ? error.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    sendRequest()
  }, [methodType, apiUrl, jsonData])

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error}</p>

  return (
    <>
      {response && (
        <>
          <p>Status: {response.status}</p>
          <pre>{JSON.stringify(response.responceJsonData, null, 2)}</pre>
        </>
      )}
    </>
  )
}