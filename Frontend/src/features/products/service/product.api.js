import axios from "axios";

const productApiInstances = axios.create({
    baseURL: "/api/products",
    withCredentials: true
})

export async function createProduct(formData) {
    const response = await productApiInstances.post("/", formData);
    return response.data;
}

export async function getSellerProduct() {
    const response = await productApiInstances.get("/seller");
    return response.data;
}

export async function getAllProducts(){
    const response = await productApiInstances.get("/")
    return response.data
}

export async function getProductById(productId){
    const response = await productApiInstances.get(`/detail/${productId}`)
    return response.data
}

export async function addProductVariant(productId, newProductVariant){
    const formData = new FormData()

    console.log("varient are",newProductVariant)

    newProductVariant.images.forEach((image) => {
        formData.append(`images`, image.file)
    })

    formData.append("stock", newProductVariant.stock)
    formData.append("priceAmount", newProductVariant.price.amount)
    formData.append("attribute", JSON.stringify(newProductVariant.attributes))

    const response = await productApiInstances.post(`/${productId}/variants`, formData)

    return response.data
}