"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import HomeSlider from "@/features/catalog/components/home/HomeSlider";
import ProductSlider from "@/features/catalog/components/home/ProductSlider";
import FeaturedCategories from "@/features/catalog/components/home/FeaturedCategories";
import type { Product } from "@/shared/storefront-ui/ProductCard";
import { apiFetch } from "@/shared/lib/api";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"women" | "men">("women");
  const [womenProducts, setWomenProducts] = useState<Product[]>([]);
  const [menProducts, setMenProducts] = useState<Product[]>([]);
  const [saleProducts, setSaleProducts] = useState<Product[]>([]);
  const [loadingWomen, setLoadingWomen] = useState(true);
  const [loadingMen, setLoadingMen] = useState(true);
  const [loadingSale, setLoadingSale] = useState(true);

  useEffect(() => {
    const prioritizeNewArrival = (items: Product[]) =>
      [...items]
        .sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)))
        .slice(0, 10);

    // 1. New Arrival - Nữ (Ưu tiên SP gắn nhãn NEW + mới nhất theo thời gian, tối đa 10 SP)
    apiFetch<Product[]>("/catalog/products?categorySlug=nu")
      .then((res) => {
        setWomenProducts(prioritizeNewArrival(res || []));
      })
      .catch(() => {})
      .finally(() => setLoadingWomen(false));

    // 2. New Arrival - Nam (Ưu tiên SP gắn nhãn NEW + mới nhất theo thời gian, tối đa 10 SP)
    apiFetch<Product[]>("/catalog/products?categorySlug=nam")
      .then((res) => {
        setMenProducts(prioritizeNewArrival(res || []));
      })
      .catch(() => {})
      .finally(() => setLoadingMen(false));

    // 3. Best Seller & Hot Deals (Sản phẩm bán chạy hoặc đang giảm giá)
    apiFetch<Product[]>("/catalog/products?hotDeals=true")
      .then((res) => {
        const list = res || [];
        setSaleProducts(list.slice(0, 10));
      })
      .catch(() => {})
      .finally(() => setLoadingSale(false));
  }, []);

  return (
    <>
      {/* 1. HERO BANNER SLIDER */}
      <HomeSlider />

      {/* 2. NEW ARRIVAL SECTION (Tối đa 10 sản phẩm) */}
      <section className="w-full min-[1200px]:px-[85px] px-[15px] mx-auto mt-[40px] mb-[60px]">
        <div className="text-center mb-[28px]">
          <div className="title-section font-[family-name:var(--font-montserrat)] text-[22px] md:text-[30px] font-semibold uppercase tracking-[2px] leading-[32px] text-[#221f20] text-center mb-[20px]">
            NEW ARRIVAL
          </div>
          <ul className="flex justify-center items-center list-none p-0 m-0">
            <li
              onClick={() => setActiveTab("women")}
              className={`inline-block font-[family-name:var(--font-montserrat)] text-[18px] md:text-[20px] leading-[30px] mr-[36px] md:mr-[56px] text-center cursor-pointer border-b-2 transition-colors ${
                activeTab === "women"
                  ? "text-[#221f20] border-[#221f20]"
                  : "text-[#6c6d70] border-transparent hover:text-[#221f20]"
              }`}
            >
              Women
            </li>
            <li
              onClick={() => setActiveTab("men")}
              className={`inline-block font-[family-name:var(--font-montserrat)] text-[18px] md:text-[20px] leading-[30px] text-center cursor-pointer border-b-2 transition-colors ${
                activeTab === "men"
                  ? "text-[#221f20] border-[#221f20]"
                  : "text-[#6c6d70] border-transparent hover:text-[#221f20]"
              }`}
            >
              Men
            </li>
          </ul>
        </div>

        <div>
          {activeTab === "women" && (
            <div className="animate-fade-in">
              <ProductSlider products={womenProducts} loading={loadingWomen} sliderId="new-women" />
              <div className="text-center mt-[24px]">
                <Link
                  href="/danh-muc/nu"
                  className="inline-block px-[40px] py-[12px] bg-white border border-[#221f20] text-[#221f20] font-normal text-[14px] uppercase tracking-[1px] no-underline rounded-tl-[20px] rounded-br-[20px] transition-all duration-300 hover:bg-[#221f20] hover:border-[#221f20] hover:text-white"
                >
                  Xem tất cả
                </Link>
              </div>
            </div>
          )}

          {activeTab === "men" && (
            <div className="animate-fade-in">
              <ProductSlider products={menProducts} loading={loadingMen} sliderId="new-men" />
              <div className="text-center mt-[24px]">
                <Link
                  href="/danh-muc/nam"
                  className="inline-block px-[40px] py-[12px] bg-white border border-[#221f20] text-[#221f20] font-normal text-[14px] uppercase tracking-[1px] no-underline rounded-tl-[20px] rounded-br-[20px] transition-all duration-300 hover:bg-[#221f20] hover:border-[#221f20] hover:text-white"
                >
                  Xem tất cả
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. FEATURED CATEGORIES SECTION */}
      <FeaturedCategories />

      {/* 4. BEST SELLER & HOT DEALS SECTION */}
      {(loadingSale || saleProducts.length > 0) && (
        <section className="w-full min-[1200px]:px-[85px] px-[15px] mx-auto mt-[60px] mb-[28px]">
          <div className="text-center mb-[25px]">
            <div className="title-section font-[family-name:var(--font-montserrat)] text-[22px] md:text-[30px] font-semibold uppercase tracking-[2px] leading-[32px] text-[#221f20] text-center mb-[20px]">
              BEST SELLER & HOT DEALS
            </div>
          </div>

          <ProductSlider products={saleProducts} loading={loadingSale} sliderId="best-seller" />

          <div className="text-center mt-[24px]">
            <Link
              href="/danh-muc/sale"
              className="inline-block px-[40px] py-[12px] bg-white border border-[#221f20] text-[#221f20] font-normal text-[14px] uppercase tracking-[1px] no-underline rounded-tl-[20px] rounded-br-[20px] transition-all duration-300 hover:bg-[#221f20] hover:border-[#221f20] hover:text-white"
            >
              Xem tất cả sản phẩm ưu đãi
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
