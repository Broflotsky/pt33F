import { IProduct } from "@/interfaces/product.interface";

const APIURL = process.env.NEXT_PUBLIC_APIURL;

export const getAllProducts = async () => {
  try {
    const responseAllProducts = await fetch(`${APIURL}/products`, {
      method: "GET",
    });
    const productsResponse: IProduct[] = await responseAllProducts.json();
    return productsResponse;
  } catch (error) {
    throw new Error(error as string);
  }
};

export const getProductById = async (id: string) => {
  try {
    const allProducts = await getAllProducts();
    const product = allProducts.find((product) => product.id === Number(id));
    if (!product) {
      throw new Error("No se encontro un producto con ese ID");
    }
    return product;
  } catch (error) {
    throw new Error(error as string);
  }
};
