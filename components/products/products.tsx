"use client";

import { VariantsWithProduct } from "@/lib/infer-types";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "../ui/badge";
import formatPrice from "@/lib/format-price";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";

type ProductTypes = {
  variants: VariantsWithProduct[];
};

export default function Products({ variants }: ProductTypes) {
  const params = useSearchParams();
  const paramTag = params.get("tag");

  const filteredVariants = useMemo(() => {
    if (paramTag && variants) {
      return variants.filter((variant) =>
        variant.variantTags.some((tag) => tag.tag === paramTag)
      );
    }
    return variants;
  }, [paramTag]);

  return (
    <main className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
      {filteredVariants.map((variant) => (
        <div className="my-3" key={variant.id}>
          <Link
            className="py-2"
            href={`/products/${variant.id}?id=${variant.id}&productID=${variant.productID}&price=${variant.product.price}&title=${variant.product.title}&type=${variant.productType}&image=${variant.variantImages[0].url}`}
          >
            <Image
              src={variant.variantImages[0].url}
              alt={variant.product.title}
              width={720}
              height={480}
              className=" rounded-md mb-2 md:mb-4  h-4/5   drop-shadow-lg "
              loading="lazy"
            />
          </Link>
            <div className=" flex flex-col    ">
              <div className="  text-center text-sm font-medium">
                <h2> {variant.product.title}</h2>
              </div>
              <div className="flex justify-center py-2  ">
              <Badge className=" text-xs md:text-sm" variant={"secondary"}>
                {formatPrice(variant.product.price)}
              </Badge>
              </div>
            </div>
        </div>
      ))}
    </main>
  );
}
