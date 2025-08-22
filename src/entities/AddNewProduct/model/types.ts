import type {UploadFile} from "antd/es/upload/interface";

export interface IAddProductFormFields {
    id: number;
    title: string
    price: number
    description: string
    images: UploadFile[]
}