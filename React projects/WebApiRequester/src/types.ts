export type MethodType = 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE'
export interface ApiRequestComponentType {
    methodType : MethodType,
    apiUrl : string,
    jsonData ?: string
}
export interface ApiRequestType {
    methodType : MethodType,
    apiUrl : string,
    data : string
}