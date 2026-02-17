"use client";
import { useQuery } from "@tanstack/react-query";
import { Spin, Button } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/redux/cartSlice";
import { RootState } from "@/redux/store";
import Image from "next/image";
import Link from "next/link";
import { fetchProducts } from "@/services/productApi";

export default function Home() {
  const { data, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state?.cart?.items);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <Spin size="large" description="Loading products..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 bg-gray-100">
      <h1 className="text-4xl font-bold text-center mb-12">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {data?.map((product) => {
          const isAdded = cartItems?.some((item) => item?.id === product?.id);
          const imageUrl = product?.thumbnail || product?.images?.[0] || "";

          return (
            <div
              key={product?.id}
              className="bg-white shadow-lg rounded-2xl p-4 flex flex-col hover:shadow-2xl transition-shadow duration-300"
            >
              {imageUrl ? (
                <Link href={`/product/${product?.id}`}>
                  <Image
                    src={imageUrl}
                    alt={product?.title}
                    width={300}
                    height={300}
                    className="rounded-xl object-cover mb-4 cursor-pointer"
                  />
                </Link>
              ) : (
                <div className="w-full h-64 bg-gray-200 rounded-xl flex items-center justify-center mb-4">
                  No Image
                </div>
              )}

              <h2 className="text-lg font-semibold text-gray-800 mb-1">
                {product?.title}
              </h2>
              <p className="text-gray-900 font-bold mb-2">
                ${product?.price}
              </p>
              <p className="text-gray-600 mb-4 line-clamp-2">
                {product?.description}
              </p>

              <div className="flex gap-2 mt-auto">
                <Link href={`/product/${product?.id}`} className="flex-1">
                  <Button type="primary" className="w-full">
                    View Details
                  </Button>
                </Link>
                <Button
                  type="primary"
                  className="w-full flex-1"
                  disabled={isAdded}
                  onClick={() => product && dispatch(addToCart(product))}
                >
                  {isAdded ? "Added" : "Add to Cart"}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
