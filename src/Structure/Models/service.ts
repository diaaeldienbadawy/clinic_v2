export interface service{
    id?:string
    title:string
    slug?:string
    service_img:File|string
    prief:string
    price_without_discount?:number
    price?:string
    description?:string
}