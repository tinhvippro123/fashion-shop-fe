"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import { PackageOpen } from "lucide-react";
import { useCartStore } from "@/features/cart-and-order/stores/cart.store";
import { useAuthStore } from "@/features/users/stores/auth.store";
import { toast } from "react-toastify";
import { apiFetch } from "@/shared/lib/api";
import { formatPrice, isLightColorHex, resolveImageUrl } from "@/shared/utils/format";
import { getSizeSortOrder } from "@/shared/utils/size";
import { LuxeBagIcon, LuxeHeartIcon } from "@/shared/icons/LuxeIcons";
import {
  ProductDetail,
  ProductColor as FullProductColor,
  ProductVariant,
} from "@/features/catalog/types/product";

interface ProductImage {
  imageUrl: string;
}

interface ProductColor {
  id: number;
  isActive: boolean;
  color: { name: string; hexCode: string };
  images: ProductImage[];
  variants?: ProductVariant[];
}

export interface Product {
  id: number;
  name: string;
  slug?: string;
  basePrice: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  discountPercent?: number;
  productColors: ProductColor[];
}

interface ProductCardProps {
  product: Product;
  isLiked?: boolean;
  onUnliked?: (productId: number) => void;
}

export default function ProductCard({
  product,
  isLiked = false,
  onUnliked,
}: ProductCardProps) {
  const initialColor =
    product.productColors?.find((c) => c.images && c.images.length > 0) ||
    product.productColors?.[0];

  const [activeColorId, setActiveColorId] = useState<number | null>(
    initialColor ? initialColor.id : null
  );
  const [isQuickSizeOpen, setIsQuickSizeOpen] = useState(false);
  const [hasError, setHasError] = useState(false);
  const quickSizeRef = useRef<HTMLDivElement>(null);

  const activeColor =
    product.productColors?.find((c) => c.id === activeColorId) ||
    initialColor;

  // Show the selected color's own images honestly (never swap to another color's photo)
  const hasImages = Boolean(activeColor?.images && activeColor.images.length > 0);

  const mainImage = hasImages
    ? resolveImageUrl(activeColor!.images[0].imageUrl)
    : null;

  const hoverImage =
    hasImages && activeColor!.images.length > 1
      ? resolveImageUrl(activeColor!.images[1].imageUrl)
      : null;

  // Sync activeColorId if productColors update
  useEffect(() => {
    if (product.productColors && product.productColors.length > 0) {
      if (!product.productColors.some((c) => c.id === activeColorId)) {
        const preferred =
          product.productColors.find((c) => c.images && c.images.length > 0) ||
          product.productColors[0];
        setActiveColorId(preferred.id);
      }
    }
  }, [product, activeColorId]);

  useEffect(() => {
    setHasError(false);
  }, [mainImage]);

  useEffect(() => {
    if (!isQuickSizeOpen) return;
    function handleClickOutside(event: MouseEvent) {
      if (
        quickSizeRef.current &&
        !quickSizeRef.current.contains(event.target as Node)
      ) {
        setIsQuickSizeOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isQuickSizeOpen]);

  const { items, addItem, showSuccessModal } = useCartStore();
  const { isAuthenticated, wishlistIds, setWishlistProductState } =
    useAuthStore();
  const liked =
    isLiked ||
    (isAuthenticated && (wishlistIds || []).includes(Number(product.id)));

  const handleToggleLike = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.info("Vui lòng đăng nhập để sử dụng danh sách yêu thích");
      return;
    }
    try {
      const res = await apiFetch<{ favorited: boolean }>(
        `/account/wishlists/${product.id}`,
        { method: "POST" }
      );
      setWishlistProductState(Number(product.id), res.favorited);
      if (!res.favorited && onUnliked) {
        onUnliked(product.id);
      }
      toast.success(
        res.favorited
          ? "Đã thêm sản phẩm vào mục yêu thích"
          : "Đã xóa khỏi danh sách yêu thích"
      );
    } catch (err) {
      toast.error((err as Error).message);
    }
  };

  const availableVariants = useMemo(() => {
    return [...(activeColor?.variants || [])].sort((a, b) => {
      const orderA =
        a.size?.sortOrder && a.size.sortOrder > 0
          ? a.size.sortOrder
          : getSizeSortOrder(a.size?.name);
      const orderB =
        b.size?.sortOrder && b.size.sortOrder > 0
          ? b.size.sortOrder
          : getSizeSortOrder(b.size?.name);
      return orderA - orderB;
    });
  }, [activeColor]);

  return (
    <div className="mb-[30px] relative transition-all duration-300">
      {product.isNew && (
        <div className="absolute top-0 -left-[5px] sm:-left-[6px] z-[10] w-[58px] sm:w-[70px] h-[36px] sm:h-[44px] pointer-events-none select-none">
          <svg
            viewBox="0 0 70 44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full block"
            aria-hidden="true"
          >
            <path
              d="M5.4 0H52C61.8 0 69.2 10.5 69.2 23.5C69.2 26.5 68.7 28.5 68.2 29.2H0L5.4 0Z"
              fill="#E7973E"
            />
            <path d="M0 29.2H6V44L0 29.2Z" fill="#AC2F33" />
          </svg>
          <span className="absolute top-0 left-0 right-[5px] sm:right-[6px] h-[24px] sm:h-[29px] flex items-center justify-center font-[family-name:var(--font-montserrat)] text-white text-[12px] sm:text-[14px] font-semibold leading-none uppercase">
            NEW
          </span>
        </div>
      )}

      {product.isBestSeller && !product.isNew && (
        <div className="absolute top-0 -left-[5px] sm:-left-[6px] z-[10] w-[88px] sm:w-[106px] h-[36px] sm:h-[44px] pointer-events-none select-none">
          <svg
            viewBox="0 0 108 44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full block"
            aria-hidden="true"
          >
            <path
              d="M6 0H108L104.2 15C103 22.8 95.5 29.5 83 29.5H0L6 0Z"
              fill="#AC2F33"
            />
            <path d="M0 29.5H6V44L0 29.5Z" fill="#D73831" />
          </svg>
          <span className="absolute top-0 left-[2px] right-[5px] sm:right-[6px] h-[24px] sm:h-[29px] flex items-center justify-center font-[family-name:var(--font-montserrat)] text-white text-[11px] sm:text-[14px] font-semibold leading-none tracking-[0.2px]">
            Best Seller
          </span>
        </div>
      )}

      {product.discountPercent && product.discountPercent > 0 ? (
        <div
          className="absolute top-[8px] right-[8px] sm:top-[10px] sm:right-[10px] z-[10] bg-[#da251d] text-white text-[11px] sm:text-[13px] font-bold w-[34px] h-[34px] sm:w-[40px] sm:h-[40px] flex items-center justify-center shadow-md"
          style={{ borderRadius: "50% 50% 0 50%" }}
        >
          -{product.discountPercent}%
        </div>
      ) : null}

      {/* Image container: Scoped hover so only hovering the image swaps it */}
      <div className="group relative overflow-hidden aspect-[2/3] bg-[#f8f9fa]">
        <Link href={`/product/${product.slug || product.id}`} className="block w-full h-full">
          {mainImage ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={
                hasError
                  ? typeof window !== "undefined" &&
                    window.location.hostname !== "localhost" &&
                    window.location.hostname !== "127.0.0.1"
                    ? "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&h=1200&q=85"
                    : "/uploads/03321697-61dc-4f30-8da7-d25085a78741.webp"
                  : mainImage
              }
              alt={product.name}
              loading="lazy"
              decoding="async"
              onError={() => setHasError(true)}
              className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-[#f8f9fa] text-[#9ca3af] p-4 text-center select-none">
              <PackageOpen className="w-9 h-9 mb-2 stroke-[1.2] text-[#b0b0b8]" />
              <span className="text-[11px] uppercase tracking-wider font-medium text-[#7a7a85]">
                Đang cập nhật ảnh
              </span>
            </div>
          )}

          {/* Hover alternate image (only rendered if distinct from main image) */}
          {hoverImage && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={hoverImage}
              alt={`${product.name} hover`}
              loading="lazy"
              decoding="async"
              className="absolute top-0 left-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-[2] pointer-events-none"
            />
          )}
        </Link>
      </div>

      <div className="pt-[15px] text-left">
        <div className="flex justify-between items-center mb-[10px]">
          <div className="flex flex-wrap gap-[6px]">
            {product.productColors?.map((pc) => {
              const isLight = isLightColorHex(pc.color.hexCode);
              return (
                <div
                  key={pc.id}
                  className={`w-[18px] h-[18px] rounded-full cursor-pointer relative border flex items-center justify-center transition-colors hover:border-gray-400 ${
                    isLight ? "border-[#d1d5db]" : "border-transparent"
                  }`}
                  style={{ backgroundColor: pc.color.hexCode }}
                  title={pc.color.name}
                  onClick={() => setActiveColorId(pc.id)}
                >
                  {activeColorId === pc.id && (
                    <svg
                      viewBox="0 0 12 12"
                      fill="none"
                      className={`w-[10px] h-[10px] pointer-events-none ${
                        isLight ? "" : "drop-shadow-[0_0.5px_1px_rgba(0,0,0,0.35)]"
                      }`}
                      aria-hidden="true"
                    >
                      <path
                        d="M2.2 6.2L4.8 8.8L9.8 3.4"
                        stroke={isLight ? "#221f20" : "#ffffff"}
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
              );
            })}
          </div>
          <button
            onClick={handleToggleLike}
            className={`transition-colors bg-transparent border-none cursor-pointer p-0 flex items-center justify-center ${
              liked
                ? "text-[#dc3545] hover:text-[#c82333]"
                : "text-[#6c757d] hover:text-[#dc3545]"
            }`}
            aria-label="Yêu thích"
            title={liked ? "Bỏ yêu thích" : "Yêu thích"}
          >
            <LuxeHeartIcon className="w-[18px] h-[18px]" filled={liked} />
          </button>
        </div>

        <div className="mb-[4px]">
          <Link
            href={`/product/${product.slug || product.id}`}
            className="text-[#6c6d70] text-[14px] leading-[16px] font-normal no-underline capitalize block hover:text-[#221F20] transition-colors h-[32px] line-clamp-2 overflow-hidden text-left"
          >
            {product.name}
          </Link>
        </div>

        <div className="flex justify-between items-end gap-[6px] mb-[8px]">
          <div className="flex flex-wrap items-baseline gap-x-[6px] sm:gap-x-[8px] pb-[2px] min-w-0">
            {product.discountPercent && product.discountPercent > 0 ? (
              <>
                <span className="text-[14px] sm:text-[16px] font-semibold text-[#221F20] whitespace-nowrap">
                  {formatPrice(
                    Math.round(
                      (product.basePrice *
                        (100 - (product.discountPercent || 0))) /
                        100
                    )
                  )}
                </span>
                <span className="text-[12px] sm:text-[13px] text-[#a8a9ad] line-through whitespace-nowrap">
                  {formatPrice(product.basePrice)}
                </span>
              </>
            ) : (
              <span className="text-[14px] sm:text-[16px] font-semibold text-[#221F20] whitespace-nowrap">
                {formatPrice(product.basePrice)}
              </span>
            )}
          </div>

          <div className="relative" ref={quickSizeRef}>
            <button
              onClick={() => setIsQuickSizeOpen(!isQuickSizeOpen)}
              className={`w-[32px] h-[32px] flex items-center justify-center cursor-pointer transition-colors duration-200 rounded-tl-[8px] rounded-br-[8px] rounded-tr-0 rounded-bl-0 ${
                isQuickSizeOpen
                  ? "bg-white text-[#221F20] border border-[#221F20]"
                  : "bg-[#221F20] text-white border border-transparent hover:bg-white hover:text-[#221F20] hover:border-[#221F20]"
              }`}
              aria-label="Thêm vào giỏ"
              title="Thêm vào giỏ"
            >
              <LuxeBagIcon className="w-[17px] h-[17px]" />
            </button>

            {isQuickSizeOpen && availableVariants.length > 0 && (
              <div className="absolute bottom-[38px] right-0 bg-white w-[64px] shadow-[0_4px_16px_rgba(0,0,0,0.12)] border border-[#E7E8E9] z-[100] animate-fadeInUp">
                <ul className="list-none p-0 m-0">
                  {availableVariants.map((variant) => {
                    const out = variant.stock <= 0;
                    return (
                      <li
                        key={variant.id}
                        onClick={() => {
                          if (out || !activeColor) return;
                          const inCart =
                            items.find((i) => i.variant.id === variant.id)
                              ?.quantity || 0;
                          if (inCart + 1 > variant.stock) {
                            toast.warning(
                              `Sản phẩm chỉ còn ${variant.stock} sản phẩm trong kho`
                            );
                            return;
                          }
                          addItem(
                            product as unknown as ProductDetail,
                            activeColor as unknown as FullProductColor,
                            variant,
                            1
                          );
                          setIsQuickSizeOpen(false);
                          showSuccessModal();
                        }}
                        className={`py-[8px] text-center text-[13px] font-semibold border-b border-[#f5f5f5] last:border-none transition-colors ${
                          out
                            ? "text-[#ccc] line-through cursor-not-allowed"
                            : "text-[#221F20] cursor-pointer hover:bg-[#221F20] hover:text-white"
                        }`}
                      >
                        {variant.size.name}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

