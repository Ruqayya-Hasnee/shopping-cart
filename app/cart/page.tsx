"use client";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store";
import { increaseQty, decreaseQty, removeFromCart } from "@/redux/cartSlice";
import { Button } from "antd";
import Link from "next/link";
import { DeleteFilled } from "@ant-design/icons";
import Image from "next/image";

export default function CartPage() {
  const items = useSelector((state: RootState) => state?.cart?.items);
  const dispatch = useDispatch();

  if (!items?.length)
    return (
      <div className="flex flex-col items-center mt-32">
        <p className="text-lg mb-4">Cart is empty!</p>
        <Link href="/">
          <Button type="primary">Back to Store</Button>
        </Link>
      </div>
    );

  const totalPrice = items?.reduce(
    (sum, item) => sum + (item?.price ?? 0) * (item?.quantity ?? 0),
    0
  );

  return (
    <div className="flex flex-col items-center min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>
      <div className="w-full max-w-3xl space-y-4">
        {items?.map((item) => {
          const imageUrl = item?.thumbnail || item?.images?.[0] || "";

          return (
            <div
              key={item?.id}
              className="flex flex-col md:flex-row justify-between items-center p-4 bg-white shadow rounded gap-4"
            >
              {/* product image */}
              <div className="shrink-0">
                {imageUrl ? (
                  <Image
                    src={imageUrl}
                    alt={item?.title}
                    width={80}
                    height={80}
                    className="rounded-lg object-cover"
                  />
                ) : (
                  <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
                    No Image
                  </div>
                )}
              </div>

              {/* product details */}
              <div className="flex-1 flex flex-col justify-center">
                <h3 className="font-semibold text-gray-800">
                  {item?.title}
                </h3>
                <p className="text-gray-900 font-bold">
                  ${item?.price}
                </p>
              </div>

              {/* quantity */}
              <div className="flex items-center gap-2">
                <Button onClick={() => item?.id && dispatch(decreaseQty(item.id))}>-</Button>
                <span className="w-6 text-center">{item?.quantity}</span>
                <Button onClick={() => item?.id && dispatch(increaseQty(item.id))}>+</Button>
              </div>

              <Button
                danger
                type="text"
                icon={<DeleteFilled style={{ fontSize: "22px" }} />}
                onClick={() => item?.id && dispatch(removeFromCart(item.id))}
              />

              {/* total Price */}
              <p className="font-semibold">
                ${((item?.price ?? 0) * (item?.quantity ?? 0)).toFixed(2)}
              </p>
            </div>
          );
        })}
      </div>

      <h2 className="text-xl font-bold mt-6">
        Total: ${totalPrice?.toFixed(2)}
      </h2>

      <Link href="/">
        <Button type="primary" className="mt-4">
          Back to Store
        </Button>
      </Link>
    </div>
  );
}
