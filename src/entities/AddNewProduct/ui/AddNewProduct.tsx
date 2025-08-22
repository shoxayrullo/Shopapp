import React, {useState} from "react";
import {
    Button, Drawer, Form, Input, InputNumber, Upload
} from "antd";
import {PlusOutlined} from "@ant-design/icons";
import TextArea from "antd/es/input/TextArea";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import axios from "axios";
import type {IAddProductFormFields} from "../model/types.ts";
import type {IProduct} from "../../../shared/types";


interface IAddProps {
    sortOption: "price" | "title";
    sortOrder: "asc" | "desc";
    currentPage: number;
}

const AddNewProduct: React.FC<IAddProps> = ({sortOption, sortOrder, currentPage}) => {
    const [form] = Form.useForm();
    const queryClient = useQueryClient();
    const [open, setOpen] = useState(false);

    const addProduct = useMutation({
        mutationFn: async (newProduct: Omit<IProduct, 'id'> & { id?: number }) => {
            const res = await axios.post("https://dummyjson.com/products/add", newProduct, {
                headers: {"Content-Type": "application/json"}
            });
            return res.data;
        },
        onSuccess: (newProduct: IProduct) => {
            queryClient.setQueryData(
                ["products", sortOption, sortOrder, currentPage],
                (oldData: { products: IProduct[], total: number }) => {
                    return {
                        ...oldData,
                        products: [newProduct, ...oldData.products],
                        total: oldData.total + 1,
                    };
                }
            );
            setOpen(false);
            form.resetFields();
        }
    });

    const onFinish = (values: IAddProductFormFields) => {
        const id = Date.now();

        addProduct.mutate({
            id: id,
            title: values.title,
            price: values.price,
            description: values.description,
            thumbnail: values.images.length ? String(values.images[0].thumbUrl) : '',
        });
    };

    return (
        <section className="addNewProduct" style={{margin: "10px 0"}}>

            <Button type="primary" onClick={() => setOpen(true)}>
                Добавить продукт +
            </Button>

            <Drawer
                title="Добавить новый продукт"
                open={open}
                onClose={() => setOpen(false)}
                width={480}
            >
                <Form
                    form={form}
                    layout="vertical"
                    style={{maxWidth: 600}}
                    onFinish={onFinish}
                >
                    <Form.Item
                        name="title"
                        label="Название"
                        rules={[{required: true, message: "Введите название"}]}
                    >
                        <Input/>
                    </Form.Item>

                    <Form.Item
                        name="price"
                        label="Цена $"
                        rules={[{required: true, message: "Введите цену"}]}
                    >
                        <InputNumber style={{width: "100%"}}/>
                    </Form.Item>

                    <Form.Item name="description" label="Описание">
                        <TextArea rows={4}/>
                    </Form.Item>

                    <Form.Item
                        name="images"
                        label="Картинка"
                        valuePropName="fileList"
                        getValueFromEvent={(e) => e.fileList}
                    >
                        <Upload listType="picture-card" beforeUpload={() => false}>
                            <button
                                style={{color: "inherit", cursor: "pointer", border: 0, background: "none"}}
                                type="button"
                            >
                                <PlusOutlined/>
                                <div style={{marginTop: 8}}>Загрузить</div>
                            </button>
                        </Upload>
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={addProduct.isPending}>
                            Добавить в список
                        </Button>
                    </Form.Item>
                </Form>
            </Drawer>
        </section>
    );
};

export default AddNewProduct;