"use client";

import { Suspense, useState } from "react";
import { Button } from "@/shared/ui/button";
import { Download } from "lucide-react";
import { CustomerTable, useCustomers } from "@/features/customers";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { toast } from "sonner";
import { apiDownloadFile } from "@/shared/lib/api";

function CustomersPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { customers, isLoading, updateCustomerStatus } = useCustomers();
  const [exporting, setExporting] = useState(false);

  const currentTab = searchParams.get("tab") || "active";

  const activeCount = customers.filter(
    (c) => c.accountStatus === "ACTIVE"
  ).length;
  const bannedCount = customers.filter(
    (c) => c.accountStatus === "BANNED"
  ).length;

  const handleTabChange = (value: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("tab", value);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      await apiDownloadFile(
        "/admin/customers/export",
        "danh-sach-khach-hang-luxe.xlsx"
      );
      toast.success("Đã xuất danh sách khách hàng ra file Excel (.xlsx)!");
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Không thể xuất danh sách khách hàng Excel"
      );
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Khách hàng</h2>
          <p className="text-muted-foreground hidden sm:block">
            Quản lý thông tin và lịch sử mua hàng của khách hàng.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="hidden sm:flex"
            onClick={handleExport}
            disabled={exporting}
          >
            <Download className="mr-2 h-4 w-4" />{" "}
            {exporting ? "Đang xuất..." : "Xuất Excel (.xlsx)"}
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="sm:hidden"
            onClick={handleExport}
            disabled={exporting}
            title="Xuất Excel (.xlsx)"
          >
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Tabs
        value={currentTab}
        onValueChange={(v) => handleTabChange(String(v))}
        className="w-full"
      >
        <TabsList className="mb-4">
          <TabsTrigger value="active">
            Đang hoạt động ({activeCount})
          </TabsTrigger>
          <TabsTrigger value="banned">Bị khóa ({bannedCount})</TabsTrigger>
        </TabsList>
        <TabsContent value="active" className="m-0">
          <CustomerTable
            customers={customers}
            isLoading={isLoading}
            onUpdateStatus={updateCustomerStatus}
          />
        </TabsContent>
        <TabsContent value="banned" className="m-0">
          <CustomerTable
            customers={customers}
            isLoading={isLoading}
            onUpdateStatus={updateCustomerStatus}
            isBannedView
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function CustomersPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-muted-foreground">
          Đang tải danh sách khách hàng...
        </div>
      }
    >
      <CustomersPageContent />
    </Suspense>
  );
}

