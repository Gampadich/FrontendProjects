import { useState } from "react"
import './App.css'
import type { MethodType, ApiRequestComponentType } from "./types"
import ApiResponse from "./ApiResponse"

export default function App() {
  const [method, setMethod] = useState<MethodType>('GET')
  const [APIurl, setApiUrl] = useState('')
  const [jsonData, setJsonData] = useState('')
  const [requestData, setRequestData] = useState<ApiRequestComponentType | null>(null)

  function handleSend() {
    setRequestData({
        apiUrl: APIurl,
        methodType: method,
        jsonData
    })
  }

  return <>
    <div className="mainDiv">
      <div>
        <select value={method} onChange={event => setMethod(event.target.value as MethodType)}>
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PATCH">PATCH</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
        <input type="text" placeholder="API URL..." onChange={event => setApiUrl(event.target.value)} />
      </div>
      {(method === 'POST' || method === 'PATCH' || method === 'PUT') && (<textarea placeholder="JSON request data..." onChange={event => setJsonData(event.target.value)}></textarea>)}
      <button onClick={handleSend}>Send</button>

      {requestData && <ApiResponse {...requestData} />}
    </div>
  </>
}
