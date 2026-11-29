"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { ProductDetail, ProductColor } from "@/features/catalog/types/product";
import SizeGuideModal from "./SizeGuideModal";
import { useCartStore } from "@/features/cart-and-order/stores/cart.store";
import { useAuthStore } from "@/features/users/stores/auth.store";
import { toast } from "react-toastify";
import { apiFetch } from "@/shared/lib/api";
import { formatPrice, isLightColorHex } from "@/shared/utils/format";
import { getSizeSortOrder } from "@/shared/utils/size";
import { MAX_CART_ITEM_QTY } from "@/shared/utils/validation";

interface ProductInfoProps {
  product: ProductDetail;
  selectedColor: ProductColor;
  onColorChange: (colorId: number) => void;
  reviewCount: number;
}

export default function ProductInfo({
  product,
  selectedColor,
  onColorChange,
  reviewCount,
}: ProductInfoProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<number | null>(
    null
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [sizeError, setSizeError] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  const sortedVariants = useMemo(() => {
    return [...(selectedColor?.variants || [])].sort((a, b) => {
      const orderA = a.size?.sortOrder && a.size.sortOrder > 0 ? a.size.sortOrder : getSizeSortOrder(a.size?.name);
      const orderB = b.size?.sortOrder && b.size.sortOrder > 0 ? b.size.sortOrder : getSizeSortOrder(b.size?.name);
      return orderA - orderB;
    });
  }, [selectedColor]);

  const { items, addItem, showSuccessModal } = useCartStore();
  const { isAuthenticated, wishlistIds, setWishlistProductState, syncWishlist } =
    useAuthStore();
  const router = useRouter();
  const liked =
    isAuthenticated && (wishlistIds || []).includes(Number(product.id));

  useEffect(() => {
    if (isAuthenticated && (!wishlistIds || wishlistIds.length === 0)) {
      syncWishlist();
    }
  }, [isAuthenticated, wishlistIds, syncWishlist]);

  const handleToggleLike = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast("Bạn cần đăng nhập để thực hiện chức năng này !", {
        style: {
          backgroundColor: "#359cb1",
          color: "#fff",
          borderRadius: "2px",
          padding: "16px",
        },
      });
      return;
    }
    try {
      const res = await apiFetch<{ favorited: boolean }>(
        `/account/wishlists/${product.id}`,
        { method: "POST" }
      );
      setWishlistProductState(Number(product.id), res.favorited);
      toast.success(
        res.favorited
          ? "Đã thêm vào danh sách yêu thích"
          : "Đã xóa khỏi danh sách yêu thích"
      );
    } catch (err) {
      toast.error((err as Error).message);
    }
  };

  const selectedVariant = selectedColor?.variants?.find(
    (v) => v.id === selectedVariantId
  );

  const handleQtyChange = (delta: number) => {
    setQuantity((prev) => {
      const next = Math.max(1, prev + delta);
      const maxAllowed = selectedVariant
        ? Math.min(MAX_CART_ITEM_QTY, Math.max(1, selectedVariant.stock))
        : MAX_CART_ITEM_QTY;
      return Math.min(next, maxAllowed);
    });
  };

  const handleAddToCart = () => {
    if (!selectedVariantId) {
      setSizeError(true);
      return;
    }
    setSizeError(false);

    const variant = selectedColor.variants.find(
      (v) => v.id === selectedVariantId
    );
    if (variant) {
      const inCart =
        items.find((i) => i.variant.id === variant.id)?.quantity || 0;
      const maxAllowed = Math.min(MAX_CART_ITEM_QTY, variant.stock);
      if (inCart + quantity > maxAllowed) {
        if (variant.stock > MAX_CART_ITEM_QTY && inCart + quantity > MAX_CART_ITEM_QTY) {
          toast.warning(
            `Mỗi phân loại sản phẩm đặt tối đa ${MAX_CART_ITEM_QTY} chiếc/đơn (trong giỏ đã có ${inCart})`
          );
          return;
        }
        toast.warning(
          inCart >= variant.stock
            ? `Bạn đã có ${inCart} sản phẩm này trong giỏ (đạt tối đa tồn kho)`
            : `Kho chỉ còn ${variant.stock} sản phẩm (trong giỏ đã có ${inCart})`
        );
        return;
      }
      addItem(product, selectedColor, variant, quantity);
      showSuccessModal();
    }
  };

  const handleBuyNow = () => {
    if (!selectedVariantId) {
      setSizeError(true);
      return;
    }
    setSizeError(false);

    const variant = selectedColor.variants.find(
      (v) => v.id === selectedVariantId
    );
    if (variant) {
      const inCart =
        items.find((i) => i.variant.id === variant.id)?.quantity || 0;
      const maxAllowed = Math.min(MAX_CART_ITEM_QTY, variant.stock);
      if (inCart + quantity > maxAllowed) {
        if (inCart >= maxAllowed) {
          router.push("/cart");
          return;
        }
        addItem(product, selectedColor, variant, maxAllowed - inCart);
        router.push("/cart");
        return;
      }
      addItem(product, selectedColor, variant, quantity);
      router.push("/cart");
    }
  };

  const baseUnitPrice = Number(selectedVariant?.price || product.basePrice || 0);
  const hasDiscount =
    product.discountPercent !== undefined && product.discountPercent > 0;
  const effectivePrice = hasDiscount
    ? Math.round((baseUnitPrice * (100 - product.discountPercent!)) / 100)
    : baseUnitPrice;

  return (
    <div className="w-full">
      <h1 className="font-[family-name:var(--font-montserrat)] font-semibold uppercase mb-[16px] text-[22px] md:text-[26px] xl:text-[30px] text-[#221f20] leading-[32px] md:leading-[36px] xl:leading-[40px] mt-0 pt-0">
        {product.name}
      </h1>

      <div className="flex items-center mb-[24px] text-[#6c6d70] text-[14px]">
        <div className="mr-[24px]">
          <span>SKU: {product.sku || `SP-${product.id}`}</span>
        </div>
        <div className="flex items-center">
          <div className="text-[#ffc107] mr-[8px]">
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
          </div>
          <span>({reviewCount} đánh giá)</span>
        </div>
      </div>

      {/* Price */}
      <div className="flex flex-wrap items-center gap-[12px] mb-[24px]">
        <b className="inline font-[family-name:var(--font-montserrat)] font-semibold text-[20px] sm:text-[24px] leading-[28px] sm:leading-[32px] text-[#221f20] text-left">
          {formatPrice(effectivePrice)}
        </b>
        {hasDiscount && (
          <>
            <del className="font-[family-name:var(--font-montserrat)] text-[14px] sm:text-[16px] leading-[22px] sm:leading-[24px] text-[#a8a9ad] line-through">
              {formatPrice(baseUnitPrice)}
            </del>
            <span className="bg-[#dc633a] text-white text-[12px] font-semibold leading-[16px] px-[8px] py-[3px] rounded-[2px]">
              -{product.discountPercent}%
            </span>
          </>
        )}
      </div>

      {/* Colors */}
      <div className="mb-[24px] mt-[16px]">
        <p className="mb-[12px] font-[family-name:var(--font-montserrat)] text-[18px] md:text-[20px] leading-[26px] md:leading-[30px] font-semibold text-[#221f20]">
          Màu sắc: {selectedColor?.color?.name}
        </p>
        <div className="flex flex-wrap items-center gap-[14px]">
          {product.productColors.map((pc) => {
            if (pc.isActive === false) return null;
            const isSelected = pc.id === selectedColor.id;
            const isLight = isLightColorHex(pc.color.hexCode);
            return (
              <button
                key={pc.id}
                type="button"
                onClick={() => {
                  onColorChange(pc.id);
                  setSelectedVariantId(null);
                  setQuantity(1);
                  setSizeError(false);
                }}
                className={`relative w-[20px] h-[20px] rounded-full border flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer p-0 ${
                  isLight ? "border-[#d1d5db]" : "border-transparent"
                }`}
                style={{ backgroundColor: pc.color.hexCode }}
                title={pc.color.name}
                aria-label={`Màu ${pc.color.name}`}
              >
                {isSelected && (
                  <svg
                    viewBox="0 0 12 12"
                    fill="none"
                    className={`w-[11px] h-[11px] pointer-events-none ${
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
              </button>
            );
          })}
        </div>
      </div>

      {/* Sizes */}
      <div className="mb-[24px]">
        <div className="mb-[12px]">
          <div className="flex flex-wrap gap-[12px]">
            {sortedVariants.map((variant) => {
              const isOutOfStock = variant.stock <= 0;
              const isSelected = selectedVariantId === variant.id;

              return (
                <button
                  key={variant.id}
                  type="button"
                  disabled={isOutOfStock}
                  onClick={() => {
                    setSelectedVariantId(variant.id);
                    setQuantity((q) => Math.min(q, Math.max(1, variant.stock)));
                    setSizeError(false);
                  }}
                  title={isOutOfStock ? "Hết hàng" : `Còn ${variant.stock} SP`}
                  className={`relative min-w-[48px] px-[6px] h-[32px] flex items-center justify-center bg-white border border-solid font-[family-name:var(--font-montserrat)] text-[16px] leading-[24px] uppercase text-left transition-colors ${
                    isOutOfStock
                      ? "border-[#e7e8e9] text-[#6c6d70] cursor-not-allowed"
                      : isSelected
                      ? "border-[#221f20] text-[#221f20] font-semibold cursor-pointer"
                      : "border-[#e7e8e9] text-[#6c6d70] font-normal hover:border-[#221f20] hover:text-[#221f20] cursor-pointer"
                  }`}
                >
                  <span>{variant.size.name}</span>
                  {isOutOfStock && (
                    <svg
                      className="absolute inset-0 w-full h-full pointer-events-none"
                      viewBox="0 0 48 32"
                      fill="none"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <line
                        x1="6"
                        y1="27"
                        x2="42"
                        y2="5"
                        stroke="#6c6d70"
                        strokeWidth="1"
                      />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>

          {selectedVariant && (
            <div className="text-[#6c757d] mt-[8px] text-[13px]">
              Tồn kho hiện tại: <strong className="text-[#222]">{selectedVariant.stock}</strong> sản phẩm
            </div>
          )}

          {sizeError && (
            <div className="text-[#dc3545] mt-[8px] text-[13px]">
              <i className="fas fa-exclamation-circle mr-[4px]"></i>
              Vui lòng chọn kích cỡ (Size)
            </div>
          )}

          {(!selectedColor?.variants || selectedColor.variants.length === 0) && (
            <div className="text-[#dc3545] mt-[8px] text-[13px]">
              Tạm hết hàng màu này.
            </div>
          )}
        </div>

        <button
          type="button"
          className="mt-[4px] inline-flex items-center gap-[8px] font-[family-name:var(--font-montserrat)] text-[#221f20] hover:text-[#000] text-[12px] leading-[16px] font-normal transition-colors cursor-pointer bg-transparent border-0 p-0"
          onClick={() => setIsSizeGuideOpen(true)}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="shrink-0"
            aria-hidden="true"
          >
            <path
              d="M11.6 1.2L14.8 4.4L4.4 14.8L1.2 11.6L11.6 1.2Z"
              stroke="#221f20"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <path
              d="M9.6 3.2L11.1 4.7M7.7 5.1L8.8 6.2M5.8 7L7.3 8.5M3.9 8.9L5 10"
              stroke="#221f20"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </svg>
          <span>Kiểm tra size của bạn</span>
        </button>
      </div>

      {/* Quantity */}
      <div className="mb-[24px] flex items-center">
        <label className="font-normal mr-[24px] mb-0 text-[15px] text-[#222]">
          Số lượng
        </label>
        <div className="inline-flex items-center border border-[#e1e1e1] rounded-tl-[20px] rounded-br-[20px] overflow-hidden h-[45px]">
          <button
            onClick={() => handleQtyChange(-1)}
            className="w-[40px] h-full bg-white text-[#333] hover:bg-[#f5f5f5] flex justify-center items-center text-[18px] transition-colors cursor-pointer"
          >
            -
          </button>
          <input
            type="text"
            value={quantity}
            readOnly
            className="w-[50px] h-full border-x border-[#e1e1e1] bg-white text-center text-[#333] font-semibold outline-none"
          />
          <button
            onClick={() => handleQtyChange(1)}
            className="w-[40px] h-full bg-white text-[#333] hover:bg-[#f5f5f5] flex justify-center items-center text-[18px] transition-colors cursor-pointer"
          >
            +
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-[8px] sm:gap-[10px] mb-[24px] w-full max-w-[420px]">
        <button
          onClick={handleAddToCart}
          className="flex-1 min-w-[120px] max-w-[170px] h-[50px] bg-[#0a0a0b] text-white border border-[#0a0a0b] font-bold text-[12px] sm:text-[13px] rounded-tl-[16px] rounded-br-[16px] transition-colors hover:bg-white hover:text-[#0a0a0b] uppercase whitespace-nowrap cursor-pointer px-2"
        >
          THÊM VÀO GIỎ
        </button>
        <button
          onClick={handleBuyNow}
          className="flex-1 min-w-[100px] max-w-[150px] h-[50px] bg-white text-[#0a0a0b] border border-[#0a0a0b] font-bold text-[12px] sm:text-[13px] rounded-tl-[16px] rounded-br-[16px] transition-colors hover:bg-[#0a0a0b] hover:text-white uppercase whitespace-nowrap cursor-pointer px-2"
        >
          MUA HÀNG
        </button>
        <button
          onClick={handleToggleLike}
          className={`w-[50px] h-[50px] flex-shrink-0 bg-white border border-[#0a0a0b] rounded-tl-[16px] rounded-br-[16px] flex items-center justify-center transition-all cursor-pointer ${
            liked
              ? "text-[#dc3545] border-[#dc3545] hover:bg-[#ffe6e6]"
              : "text-[#0a0a0b] hover:bg-[#f9f9f9]"
          }`}
        >
          <i
            className={
              liked ? "fas fa-heart text-[18px]" : "far fa-heart text-[18px]"
            }
          ></i>
        </button>
      </div>

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />
    </div>
  );
}

