"use client";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Spin, Button } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/redux/cartSlice";
import { RootState } from "@/redux/store";
import Image from "next/image";
import { fetchProductById } from "@/services/productApi";

export default function ProductDetails() {
  const params = useParams();
  const id = params?.id as string | undefined;
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state?.cart?.items);

  const { data, isLoading } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(id!),
    enabled: !!id,
  });

  if (!id)
    return <div className="pt-32 text-center text-red-600">Invalid Product ID</div>;

  if (isLoading || !data) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <Spin size="large" description="Loading product..." />
      </div>
    );
  }

  const isAdded = cartItems?.some((item) => item?.id === data?.id);
  const imageUrl = data?.thumbnail || data?.images?.[0] || "";

  return (
    <div className="min-h-[93vh] flex justify-center py-12 px-4 bg-gray-100">
      <div className="max-w-5xl w-full bg-white shadow-xl rounded-2xl p-10 flex flex-col md:flex-row gap-10 items-center">

        {/* image */}
        <div className="w-full md:w-1/3 flex justify-center items-center">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={data?.title}
              width={320}
              height={320}
              className="rounded-xl object-contain"
            />
          ) : (
            <div className="w-80 h-80 bg-gray-200 flex items-center justify-center rounded-xl">
              No Image
            </div>
          )}
        </div>

        {/* details     */}
        <div className="flex-1 flex flex-col justify-center">
          <h1 className="text-3xl font-bold text-gray-800">{data?.title}</h1>
          <p className="text-gray-600 mt-3 leading-relaxed">{data?.description}</p>
          <p className="text-2xl font-semibold text-gray-900 mt-6">${data?.price}</p>
          <Button
            type="primary"
            className="w-full md:w-56 mt-6 h-11 rounded-lg"
            disabled={isAdded}
            onClick={() => data && dispatch(addToCart(data))}
          >
            {isAdded ? "Added" : "Add to Cart"}
          </Button>
        </div>

      </div>
    </div>
  );
}
