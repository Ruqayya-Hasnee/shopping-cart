"use client";

import { Card, Button } from "antd";
import { Product } from "@/types/types";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/redux/cartSlice";
import { RootState } from "@/redux/store";
import Link from "next/link";

export default function ProductCard({ product }: { product: Product }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state?.cart?.items ?? []);
  const isAdded = cartItems?.some((item) => item?.id === product?.id);

  return (
    <Card
      hoverable
      className="flex flex-col items-center justify-between p-6 shadow-lg hover:shadow-2xl rounded-xl"
    >
      <h2 className="text-xl font-semibold mb-2 text-gray-800">{product?.title}</h2>
      <p className="text-gray-600 font-medium mb-4">${product?.price}</p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link href={`/product/${product?.id}`}>
          <Button type="default" className="hover:bg-gray-100">
            View Details
          </Button>
        </Link>
        <Button
          type="primary"
          disabled={isAdded}
          className="hover:brightness-110"
          onClick={() => product && dispatch(addToCart(product))}
        >
          {isAdded ? "Added" : "Add to Cart"}
        </Button>
      </div>
    </Card>
  );
}
