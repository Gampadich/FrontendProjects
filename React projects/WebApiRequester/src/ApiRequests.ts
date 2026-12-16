import type { ApiRequestType } from "./types"

export async function requestWithoutData(apiUrl : string){
    const responce = await fetch(apiUrl)
    const status = responce.status
    const responceJsonData = await responce.json()
    return {
        status,
        responceJsonData
    }
}

export async function requestWithData({methodType, apiUrl, data} : ApiRequestType){
    const responce = await fetch(
        apiUrl,
        {
            method : methodType,
            headers : {
                'Content-Type' : 'application/json'
            },
            body : JSON.stringify(data)
        }
    )
    const status = responce.status
    const responceJsonData = await responce.json()
    return {
        status,
        responceJsonData
    }
}
