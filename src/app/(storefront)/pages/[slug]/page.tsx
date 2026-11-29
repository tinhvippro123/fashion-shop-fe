"use client";

import React, { use, useState } from "react";
import Link from "next/link";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqCategory {
  groupTitle: string;
  items: FaqItem[];
}

interface StaticPageItem {
  slug: string;
  sidebarLabel: string;
  heading: string;
  breadcrumb: string;
  content?: string;
  faqGroups?: FaqCategory[];
}

const FAQ_GROUPS: FaqCategory[] = [
  {
    groupTitle: "I. TÀI KHOẢN CỦA TÔI",
    items: [
      {
        question: "1. Làm thế nào để quản lý thông tin cá nhân và sổ địa chỉ trên LUXE Fashion?",
        answer:
          "Sau khi đăng nhập tài khoản trên website LUXE Fashion, Quý khách nhấn vào biểu tượng Tài khoản ở góc phải trên cùng và chọn mục \"Thông tin tài khoản\" để cập nhật họ tên, số điện thoại, ngày sinh, giới tính; hoặc chọn \"Sổ địa chỉ\" để thêm mới và đặt địa chỉ nhận hàng mặc định.",
      },
      {
        question: "2. Làm cách nào để thay đổi mật khẩu tài khoản?",
        answer:
          "Quý khách đăng nhập vào website, nhấn vào biểu tượng Tài khoản ở góc phải trên cùng → chọn \"Thông tin tài khoản\" → chuyển sang mục \"Đổi mật khẩu\", nhập Mật khẩu hiện tại, Mật khẩu mới và Xác nhận mật khẩu mới để hoàn tất.",
      },
      {
        question: "3. Tôi quên mật khẩu đăng nhập thì phải làm sao?",
        answer:
          "Tại trang Đăng nhập, Quý khách nhấn vào liên kết \"Quên mật khẩu?\", nhập địa chỉ Email đã đăng ký tài khoản. Hệ thống sẽ gửi mã xác thực OTP về Email để Quý khách thiết lập lại mật khẩu mới một cách an toàn.",
      },
    ],
  },
  {
    groupTitle: "II. ĐẶT HÀNG & MÃ GIẢM GIÁ (VOUCHER)",
    items: [
      {
        question: "4. Tôi không đăng ký tài khoản có đặt mua hàng được không?",
        answer:
          "Hoàn toàn được! LUXE Fashion hỗ trợ đặt hàng nhanh cho cả khách vãng lai (Guest Checkout). Quý khách chỉ cần điền đầy đủ họ tên, số điện thoại, email và địa chỉ nhận hàng tại bước Thanh toán, sau đó có thể tra cứu tiến độ đơn bất kỳ lúc nào tại mục \"Tra cứu đơn\" bằng Mã đơn hàng.",
      },
      {
        question: "5. Làm thế nào để áp dụng mã giảm giá (Voucher) khi thanh toán?",
        answer:
          "Tại trang Thanh toán (Checkout), Quý khách nhập mã ưu đãi (ví dụ: WELCOME50, LUXE10, VIP200) vào ô \"Mã giảm giá\" và nhấn \"Áp dụng\". Hệ thống sẽ tự động kiểm tra điều kiện giá trị đơn tối thiểu và trừ trực tiếp số tiền ưu đãi vào tổng thanh toán.",
      },
      {
        question: "6. Làm cách nào để tôi hủy đơn hàng hoặc đổi địa chỉ nhận hàng?",
        answer:
          "Nếu đơn hàng đang ở trạng thái \"Chờ xác nhận\", Quý khách có thể vào mục \"Quản lý đơn hàng\" (hoặc \"Tra cứu đơn\"), mở chi tiết đơn hàng và nhấn \"Hủy đơn hàng\", sau đó đặt lại đơn mới. Trường hợp đơn đã chuyển sang trạng thái Đang đóng gói / Đang giao, Quý khách vui lòng liên hệ Hotline 1800 2026 để bộ phận CSKH hỗ trợ kịp thời.",
      },
    ],
  },
  {
    groupTitle: "III. THANH TOÁN & VẬN CHUYỂN",
    items: [
      {
        question: "7. LUXE Fashion hỗ trợ những phương thức thanh toán nào?",
        answer:
          "Hệ thống hiện hỗ trợ 02 phương thức tiện lợi: (1) Thanh toán tiền mặt khi nhận hàng (COD) trên toàn quốc; và (2) Thanh toán trực tuyến an toàn qua cổng VNPay (quét mã QR Ngân hàng, thẻ ATM nội địa hoặc thẻ thanh toán quốc tế).",
      },
      {
        question: "8. Thời gian giao hàng và phí vận chuyển được tính như thế nào?",
        answer:
          "Phí vận chuyển tiêu chuẩn toàn quốc là 30.000đ/đơn hàng. Thời gian giao hàng dự kiến từ 1 – 3 ngày làm việc đối với khu vực nội thành TP.HCM, Hà Nội và từ 3 – 5 ngày làm việc đối với các tỉnh thành khác.",
      },
    ],
  },
  {
    groupTitle: "IV. ĐỔI TRẢ, BẢO HÀNH & ĐÁNH GIÁ SẢN PHẨM",
    items: [
      {
        question: "9. Sản phẩm mua online không vừa size có được hỗ trợ đổi không?",
        answer:
          "LUXE Fashion hỗ trợ đổi size / đổi mẫu trong vòng 15 ngày kể từ ngày nhận hàng đối với sản phẩm còn nguyên tem mác, mã vạch SKU, chưa qua giặt ủi hoặc sử dụng (áp dụng cho các sản phẩm nguyên giá hoặc giảm giá dưới 50%).",
      },
      {
        question: "10. Làm thế nào để gửi đánh giá nhận xét cho sản phẩm?",
        answer:
          "Để đảm bảo tính minh bạch và khách quan, chức năng \"Đánh giá sản phẩm\" tại trang chi tiết sản phẩm được mở cho các tài khoản khách hàng đã đặt mua và nhận thành công sản phẩm đó. Quý khách chỉ cần đăng nhập, mở sản phẩm đã mua, chọn tab \"Đánh giá\" để chấm sao (1–5 sao) và chia sẻ cảm nhận thực tế.",
      },
    ],
  },
];

const PAGES: StaticPageItem[] = [
  {
    slug: "ve-chung-toi",
    sidebarLabel: "Về LUXE Fashion",
    heading: "VỀ THƯƠNG HIỆU LUXE FASHION",
    breadcrumb: "Về LUXE Fashion",
    content: `
      <p><strong>LUXE Fashion</strong> là thương hiệu thời trang thiết kế hiện đại tại Việt Nam, ra đời với sứ mệnh tôn vinh khí chất thanh lịch, phong thái tự tin và dấu ấn cá nhân riêng biệt của người mặc trong từng khoảnh khắc công sở lẫn nhịp sống thường nhật.</p>

      <h3>1. Triết lý thiết kế & Dòng sản phẩm chủ đạo</h3>
      <p>Đặt sự chỉn chu trong phom dáng và cảm giác thoải mái làm trọng tâm, LUXE Fashion phát triển hai dòng sản phẩm song hành:</p>
      <ul>
        <li><strong>LUXE Ladies (Thời trang Nữ):</strong> Các thiết kế đầm công sở, đầm chữ A xếp ly, áo sơ mi tơ lụa, chân váy midi và áo khoác Tweed sang trọng — kết hợp hài hòa giữa đường cắt tinh tế và bảng màu trang nhã, tôn trọn đường nét mềm mại của phái đẹp.</li>
        <li><strong>LUXE Men (Thời trang Nam):</strong> Hệ trang phục dành cho quý ông hiện đại gồm áo sơ mi Regular/Slim Fit, áo Polo Cool Air &amp; Modal thoáng khí, quần âu Tuytsi, quần Khaki năng động và dòng áo khoác dạ lông cừu khâu tay thủ công đẳng cấp.</li>
      </ul>

      <h3>2. Cam kết tuyển chọn chất liệu bền vững</h3>
      <p>Mỗi thiết kế của LUXE đều bắt đầu từ khâu tuyển chọn nguyên phụ liệu khắt khe: từ sợi <strong>Tencel thanh lụa</strong>, <strong>Lụa dệt vân</strong>, <strong>Tinh sợi định hình Tuytsi</strong> ít nhăn cho đến <strong>Wool Blend Tweed</strong> và <strong>Dạ lông cừu tự nhiên</strong> giữ phom vượt trội. Từng sản phẩm đều đính kèm hướng dẫn giặt ủi và bảo quản chuyên biệt theo đúng đặc tính vật lý của từng loại sợi vải.</p>

      <h3>3. Trải nghiệm mua sắm trực tuyến tận tâm</h3>
      <p>Thông qua nền tảng thương mại điện tử đồng bộ, LUXE Fashion mang đến trải nghiệm mua sắm minh bạch với hình ảnh thực tế đa góc chụp theo từng phiên bản màu, bảng thông số tư vấn kích cỡ chuẩn xác, thanh toán trực tuyến an toàn và đội ngũ Chăm sóc Khách hàng luôn sẵn sàng đồng hành.</p>
      <ul>
        <li><strong>Hotline CSKH miễn phí:</strong> 1800 2026 (08:30 – 22:00 hàng ngày)</li>
        <li><strong>Email hỗ trợ:</strong> cskh@luxe.vn</li>
        <li><strong>Văn phòng đại diện:</strong> 68 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh</li>
      </ul>
    `,
  },
  {
    slug: "huong-dan-mua-hang",
    sidebarLabel: "Hướng dẫn mua hàng",
    heading: "HƯỚNG DẪN MUA HÀNG TRỰC TUYẾN",
    breadcrumb: "Hướng dẫn mua hàng",
    content: `
      <p>Mua sắm trực tuyến tại <strong>LUXE Fashion</strong> thật nhanh chóng và thuận tiện. Quý khách chỉ cần thực hiện theo các bước dưới đây:</p>

      <h3>1. Quy trình 6 bước đặt hàng</h3>
      <ul>
        <li><strong>Bước 1 — Tìm kiếm &amp; Lựa chọn danh mục:</strong> Truy cập thanh điều hướng <strong>Nữ</strong>, <strong>Nam</strong>, <strong>Sale</strong> hoặc sử dụng ô <em>Tìm kiếm sản phẩm</em> để lọc nhanh theo tên, màu sắc, mức giá và kích cỡ mong muốn.</li>
        <li><strong>Bước 2 — Xem chi tiết &amp; Chọn kích cỡ:</strong> Nhấn vào sản phẩm để xem bộ ảnh thực tế theo từng màu sắc, tham khảo <em>Bảng tư vấn size</em> cùng thông tin chi tiết về chất liệu và cách bảo quản.</li>
        <li><strong>Bước 3 — Thêm vào giỏ hàng:</strong> Chọn đúng <strong>Màu sắc</strong>, <strong>Size (S, M, L, XL, XXL)</strong>, số lượng cần mua rồi nhấn <strong>Thêm vào giỏ</strong> hoặc <strong>Mua hàng</strong>.</li>
        <li><strong>Bước 4 — Kiểm tra giỏ hàng &amp; Áp dụng Voucher:</strong> Kiểm tra lại danh sách sản phẩm và nhập mã ưu đãi (nếu có) tại trang Thanh toán để được giảm trừ trực tiếp.</li>
        <li><strong>Bước 5 — Điền thông tin giao nhận &amp; Chọn thanh toán:</strong> Chọn nhanh địa chỉ từ <em>Sổ địa chỉ</em> (đối với thành viên đã đăng nhập) hoặc nhập thông tin người nhận, sau đó lựa chọn phương thức <strong>Thanh toán khi nhận hàng (COD)</strong> hoặc <strong>Thanh toán trực tuyến VNPay</strong>.</li>
        <li><strong>Bước 6 — Xác nhận đặt hàng:</strong> Nhấn <strong>Hoàn tất đơn hàng</strong>. Hệ thống sẽ cấp ngay <strong>Mã đơn hàng</strong> và gửi thông báo xác nhận tới tài khoản/email của Quý khách.</li>
      </ul>

      <h3>2. Hướng dẫn thay đổi thông tin hoặc hủy đơn hàng</h3>
      <p>Trong trường hợp Quý khách muốn thay đổi địa chỉ nhận hàng, số điện thoại hoặc hủy đơn vừa đặt:</p>
      <ul>
        <li><strong>Trường hợp 1 — Đơn hàng đang ở trạng thái "Chờ xác nhận":</strong> Quý khách truy cập mục <strong>Quản lý đơn hàng</strong> (hoặc trang <strong>Tra cứu đơn</strong>), nhập mã đơn hàng để mở trang chi tiết và nhấn nút <strong>Hủy đơn hàng</strong>, sau đó đặt lại đơn mới với thông tin chính xác.</li>
        <li><strong>Trường hợp 2 — Đơn hàng đã chuyển sang trạng thái "Đã xác nhận / Đang giao":</strong> Quý khách vui lòng liên hệ ngay <strong>Hotline 1800 2026</strong> hoặc gửi tin nhắn tại mục <strong>Liên hệ</strong> kèm mã đơn hàng để bộ phận CSKH hỗ trợ điều chỉnh sớm nhất.</li>
      </ul>
    `,
  },
  {
    slug: "chinh-sach-thanh-toan",
    sidebarLabel: "Chính sách thanh toán",
    heading: "CHÍNH SÁCH THANH TOÁN & GIAO NHẬN",
    breadcrumb: "Chính sách thanh toán",
    content: `
      <h3>1. Các hình thức thanh toán tại LUXE Fashion</h3>
      <p>Nhằm mang lại sự linh hoạt và an toàn tối đa khi mua sắm trực tuyến, LUXE Fashion áp dụng 02 hình thức thanh toán chính thức:</p>
      <ul>
        <li><strong>Thanh toán khi nhận hàng (COD):</strong> Quý khách thanh toán trực tiếp bằng tiền mặt cho nhân viên giao vận ngay khi nhận được kiện hàng (bao gồm giá trị sản phẩm sau ưu đãi và phí vận chuyển tiêu chuẩn).</li>
        <li><strong>Thanh toán trực tuyến qua cổng VNPay:</strong> Hỗ trợ quét mã <strong>VNPay-QR</strong> trên ứng dụng Mobile Banking của hơn 40 ngân hàng Việt Nam, thẻ ATM nội địa và thẻ thanh toán quốc tế. Mọi giao dịch đều được mã hóa bảo mật theo chuẩn SSL/TLS.</li>
      </ul>

      <h3>2. Biểu phí &amp; Thời gian giao nhận vận chuyển</h3>
      <ul>
        <li><strong>Phí vận chuyển tiêu chuẩn:</strong> Áp dụng mức phí đồng nhất <strong>30.000 VNĐ/đơn hàng</strong> trên toàn quốc.</li>
        <li><strong>Thời gian giao hàng dự kiến:</strong>
          <br />- Khu vực nội thành TP. Hồ Chí Minh &amp; Hà Nội: từ <strong>1 – 3 ngày làm việc</strong> kể từ thời điểm xác nhận đơn.
          <br />- Khu vực ngoại thành và các tỉnh/thành phố khác: từ <strong>3 – 5 ngày làm việc</strong> tùy địa bàn tuyến huyện/đảo.
        </li>
      </ul>

      <h3>3. Lưu ý khi nhận hàng &amp; Đảm bảo quyền lợi</h3>
      <p>Quý khách vui lòng chỉ nhận kiện hàng khi bao bì đóng gói còn nguyên vẹn, băng keo niêm phong không có dấu hiệu rách hở hay móp méo bất thường.</p>
      <p>Để đảm bảo quyền lợi minh bạch tối đa trong trường hợp phát sinh lỗi từ nhà sản xuất hoặc sai sót trong khâu đóng gói/vận chuyển, Quý khách vui lòng <strong>quay lại video quá trình mở hộp sản phẩm</strong> và gửi về email <strong>cskh@luxe.vn</strong> hoặc trang <strong>Liên hệ</strong> để được xử lý đổi mới miễn phí nhanh nhất.</p>
    `,
  },
  {
    slug: "chinh-sach-bao-hanh",
    sidebarLabel: "Bảo hành trọn đời",
    heading: "CHÍNH SÁCH BẢO HÀNH & SỬA CHỮA TRỌN ĐỜI",
    breadcrumb: "Bảo hành trọn đời",
    content: `
      <p>Khi mua sắm các sản phẩm thiết kế chính hãng tại <strong>LUXE Fashion</strong>, Quý khách được hưởng đặc quyền <strong>bảo hành đường may và phụ liệu cơ bản miễn phí trọn đời</strong>!</p>

      <h3>1. Hạng mục hỗ trợ bảo hành miễn phí</h3>
      <ul>
        <li>Xử lý các lỗi kỹ thuật về đường chỉ may, bục chỉ, tuột gấu trong quá trình sử dụng.</li>
        <li>Hỗ trợ đơm lại cúc/khuy dự phòng, tra sửa hoặc thay thế khóa kéo tương đương của sản phẩm.</li>
        <li>Hỗ trợ chỉnh sửa phom cơ bản như cắt ngắn lên gấu quần/đầm, bóp nới eo nhẹ trong phạm vi cho phép mà không làm biến dạng cấu trúc thiết kế gốc.</li>
      </ul>

      <h3>2. Các trường hợp nằm ngoài phạm vi bảo hành miễn phí</h3>
      <ul>
        <li>Các dòng chất liệu có kết cấu sợi đặc thù dễ biến dạng nếu can thiệp cắt nối như: <strong>vải len dệt kim, thun lạnh co giãn, vải ren hoa văn đối xứng, denim wash màu</strong> hoặc <strong>áo khoác dạ lông cừu khâu tay thủ công (Handsewn)</strong>.</li>
        <li>Sản phẩm bị rách, xù lông, co rút, loang màu hoặc cháy xém bề mặt vải do giặt ướt/sấy/ủi sai với <em>Hướng dẫn bảo quản</em> đính kèm trên từng sản phẩm (ví dụ giặt máy đối với đồ Tweed, Lụa tơ tằm hoặc Dạ lông cừu).</li>
        <li>Yêu cầu thay đổi hoàn toàn kiểu dáng thiết kế ban đầu (ví dụ hạ cổ áo, cắt tay dài thành tay ngắn, thu nhỏ toàn bộ phom quá 1 cỡ size).</li>
      </ul>

      <h3>3. Hướng dẫn gửi yêu cầu bảo hành</h3>
      <p>Quý khách chỉ cần liên hệ trước qua <strong>Hotline 1800 2026</strong> hoặc gửi thông tin kèm mã đơn hàng tại trang <strong>Liên hệ</strong>. Bộ phận Kỹ thuật của LUXE sẽ tiếp nhận, tư vấn phương án xử lý phù hợp và thông báo thời gian hoàn thiện cụ thể (thông thường từ 3 – 5 ngày làm việc).</p>
    `,
  },
  {
    slug: "chinh-sach-doi-tra",
    sidebarLabel: "Chính sách đổi trả",
    heading: "CHÍNH SÁCH ĐỔI TRẢ HÀNG",
    breadcrumb: "Chính sách đổi trả",
    content: `
      <h3>1. Thời gian áp dụng đổi hàng</h3>
      <p>LUXE Fashion hỗ trợ đổi size, đổi màu hoặc đổi sang sản phẩm khác trong vòng <strong>15 ngày</strong> kể từ ngày Quý khách nhận hàng thành công (căn cứ theo dấu xác nhận của đơn vị vận chuyển).</p>

      <h3>2. Điều kiện chấp nhận đổi hàng</h3>
      <ul>
        <li>Sản phẩm gửi đổi phải còn <strong>nguyên nhãn mác, thẻ bài, mã vạch SKU</strong>, chưa qua sử dụng, chưa qua giặt ủi và không bám mùi lạ (nước hoa, hóa chất, mỹ phẩm).</li>
        <li>Có đầy đủ thông tin Mã đơn hàng trên hệ thống LUXE Fashion.</li>
        <li>Mỗi đơn hàng được hỗ trợ đổi tối đa <strong>01 lần</strong> sang sản phẩm có giá trị bằng hoặc cao hơn giá trị thanh toán thực tế của sản phẩm cần đổi (Quý khách thanh toán phần chênh lệch nếu sản phẩm mới có giá cao hơn).</li>
        <li>Trường hợp sản phẩm phát sinh lỗi kỹ thuật từ nhà sản xuất hoặc giao nhầm màu/size so với đơn đặt, <strong>LUXE Fashion chịu 100% chi phí vận chuyển đổi trả 2 chiều</strong>.</li>
      </ul>

      <h3>3. Các trường hợp từ chối đổi trả</h3>
      <ul>
        <li>Sản phẩm thuộc chương trình ưu đãi sâu, xả kho <strong>giảm giá trên 50%</strong> (trừ trường hợp lỗi từ nhà sản xuất).</li>
        <li>Quá thời hạn 15 ngày kể từ ngày nhận hàng.</li>
        <li>Sản phẩm đã cắt rời tem mác, đã chỉnh sửa số đo hoặc hư hỏng do bảo quản sai quy cách hướng dẫn.</li>
      </ul>

      <h3>4. Quy trình đăng ký đổi hàng Online</h3>
      <ul>
        <li><strong>Bước 1:</strong> Liên hệ Tổng đài <strong>1800 2026</strong> hoặc gửi yêu cầu tại mục <strong>Liên hệ</strong> (chọn chủ đề <em>Đổi trả &amp; Bảo hành</em>) kèm Mã đơn hàng và mã/size sản phẩm muốn đổi sang.</li>
        <li><strong>Bước 2:</strong> Sau khi CSKH xác nhận giữ size sản phẩm mới, Quý khách đóng gói cẩn thận sản phẩm kèm ghi chú: <em>"Đổi hàng – [Mã đơn hàng] – Đổi sang [Size/Màu]"</em> và gửi về trung tâm tiếp nhận của LUXE.</li>
        <li><strong>Bước 3:</strong> Ngay khi kiểm tra sản phẩm hợp lệ, LUXE sẽ xuất kho gửi sản phẩm mới đến tận tay Quý khách trong vòng 2 – 4 ngày làm việc.</li>
      </ul>
    `,
  },
  {
    slug: "chinh-sach-bao-mat",
    sidebarLabel: "Chính sách bảo mật",
    heading: "CHÍNH SÁCH BẢO MẬT THÔNG TIN",
    breadcrumb: "Chính sách bảo mật",
    content: `
      <p><strong>LUXE Fashion</strong> tôn trọng và cam kết bảo vệ tuyệt đối quyền riêng tư cũng như dữ liệu cá nhân của Quý khách hàng theo đúng quy định của pháp luật Việt Nam về Thương mại điện tử và Bảo vệ dữ liệu cá nhân.</p>

      <h3>1. Mục đích và phạm vi thu thập thông tin</h3>
      <p>Các thông tin cá nhân được thu thập khi Quý khách đăng ký tài khoản hoặc đặt hàng trên hệ thống bao gồm: <strong>Họ và tên, Địa chỉ Email, Số điện thoại, Ngày sinh, Giới tính và Địa chỉ giao nhận hàng hóa</strong>. Dữ liệu này chỉ phục vụ cho việc:</p>
      <ul>
        <li>Xử lý, xác nhận đơn đặt hàng và giao nhận trang phục đúng địa chỉ người nhận.</li>
        <li>Gửi thông báo trạng thái đơn hàng, hỗ trợ đổi trả, bảo hành và giải đáp yêu cầu liên hệ của khách hàng.</li>
        <li>Tư vấn kích cỡ phù hợp và cung cấp lịch sử mua sắm minh bạch trong tài khoản cá nhân.</li>
      </ul>

      <h3>2. An toàn lưu trữ &amp; Bảo mật mật khẩu</h3>
      <ul>
        <li>Mật khẩu tài khoản của khách hàng được băm mật mã một chiều (<strong>BCrypt</strong>), đảm bảo kể cả quản trị viên hệ thống cũng không thể đọc được mật khẩu gốc của người dùng.</li>
        <li>Thông tin thanh toán trực tuyến được xử lý trực tiếp trên cổng thanh toán đạt chuẩn bảo mật ngân hàng của <strong>VNPay</strong>; LUXE Fashion hoàn toàn không lưu trữ số thẻ hay mã CVV/OTP của khách hàng.</li>
      </ul>

      <h3>3. Cam kết không chia sẻ dữ liệu cho bên thứ ba</h3>
      <p>LUXE Fashion tuyệt đối không mua bán, trao đổi hay tiết lộ thông tin khách hàng cho bất kỳ bên thứ ba nào vì mục đích thương mại. Thông tin tên, số điện thoại và địa chỉ nhận hàng chỉ được cung cấp duy nhất cho đối tác vận chuyển nhằm thực hiện giao đơn hàng của chính Quý khách.</p>

      <h3>4. Quyền kiểm tra và chỉnh sửa dữ liệu của khách hàng</h3>
      <p>Quý khách có toàn quyền tự truy cập vào mục <strong>Thông tin tài khoản</strong> và <strong>Sổ địa chỉ</strong> bất cứ lúc nào để kiểm tra, cập nhật, điều chỉnh thông tin cá nhân hoặc gửi yêu cầu hỗ trợ dữ liệu về địa chỉ <strong>cskh@luxe.vn</strong>.</p>
    `,
  },
  {
    slug: "dieu-khoan-dich-vu",
    sidebarLabel: "Điều khoản dịch vụ",
    heading: "CHÍNH SÁCH ĐIỀU KHOẢN SỬ DỤNG",
    breadcrumb: "Điều khoản dịch vụ",
    content: `
      <h3>1. Giới thiệu chung</h3>
      <p>Website <strong>LUXE Fashion</strong> là kênh mua sắm trực tuyến chính thức và chăm sóc khách hàng của thương hiệu thời trang LUXE. Khi truy cập, đăng ký tài khoản hoặc thực hiện đặt hàng trên website, Quý khách được hiểu là đã đọc, hiểu và đồng ý tuân thủ các điều khoản dịch vụ dưới đây.</p>

      <h3>2. Quy định về tài khoản khách hàng</h3>
      <ul>
        <li>Khách hàng cam kết cung cấp thông tin chính xác về họ tên, số điện thoại và địa chỉ nhận hàng để đảm bảo quyền lợi giao nhận và bảo hành sau mua.</li>
        <li>Mỗi khách hàng có trách nhiệm tự bảo quản mật khẩu và thông báo ngay cho bộ phận CSKH của LUXE khi phát hiện hành vi truy cập trái phép vào tài khoản của mình.</li>
        <li>Hệ thống có quyền tạm khóa các tài khoản có hành vi phát tán nội dung vi phạm pháp luật, giả mạo thông tin hoặc đặt đơn ảo cố ý gây gián đoạn hoạt động vận hành kho.</li>
      </ul>

      <h3>3. Quy định về giá bán, tồn kho &amp; chương trình ưu đãi</h3>
      <ul>
        <li>Giá niêm yết trên website là giá bán lẻ đã bao gồm thuế GTGT (chưa bao gồm phí vận chuyển tiêu chuẩn nếu có).</li>
        <li>Số lượng tồn kho của từng biến thể <em>(Màu sắc × Kích cỡ)</em> được đồng bộ theo thời gian thực. Trong trường hợp hiếm gặp khi hai đơn hàng thanh toán cùng tích tắc cho sản phẩm cuối cùng trong kho, CSKH sẽ liên hệ ngay để hỗ trợ đổi mẫu tương đương hoặc hoàn tiền 100% đối với đơn đã thanh toán trước.</li>
        <li>Mỗi mã giảm giá (Voucher) có thời hạn hiệu lực, số lượt sử dụng tối đa và giá trị đơn hàng tối thiểu được công bố rõ ràng khi áp dụng.</li>
      </ul>

      <h3>4. Quyền sở hữu trí tuệ</h3>
      <p>Toàn bộ thiết kế giao diện, biểu trưng thương hiệu <strong>LUXE</strong>, hình ảnh sản phẩm, bài viết giới thiệu và hướng dẫn bảo quản trên website đều thuộc quyền sở hữu hợp pháp của LUXE Fashion. Mọi hành vi sao chép sử dụng cho mục đích thương mại mà chưa có sự đồng ý bằng văn bản đều không được phép.</p>
    `,
  },
  {
    slug: "cau-hoi-thuong-gap",
    sidebarLabel: "Q&A",
    heading: "Q&A — CÂU HỎI THƯỜNG GẶP",
    breadcrumb: "Q&A",
    faqGroups: FAQ_GROUPS,
  },
];

export default function StaticPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const [isOpenMobileMenu, setIsOpenMobileMenu] = useState(false);
  const [openFaqKeys, setOpenFaqKeys] = useState<Record<string, boolean>>({
    "0-0": true,
  });

  const currentPage = PAGES.find((p) => p.slug === slug) || PAGES[0];

  const toggleFaq = (key: string) => {
    setOpenFaqKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="container-luxe px-[15px] min-[1200px]:px-[85px] mx-auto mt-[20px] mb-[70px] font-[family-name:var(--font-montserrat)]">
      {/* Breadcrumb */}
      <div className="text-[13px] font-normal text-[#6c6d70] border-b border-[#ebebeb] py-[16px] mb-[36px] flex flex-wrap items-center">
        <Link
          href="/"
          className="text-[#6c6d70] hover:text-[#221f20] transition-colors"
        >
          Trang chủ
        </Link>
        <span className="mx-[10px] text-[#999]">-</span>
        <span className="text-[#221f20] font-medium">
          {currentPage.breadcrumb}
        </span>
      </div>

      <div className="flex flex-col md:flex-row items-start gap-[32px] lg:gap-[48px]">
        {/* Left Sidebar — Asymmetric IVY moda Signature Card (Hình 1) */}
        <aside className="hidden md:block w-full md:w-[270px] lg:w-[300px] shrink-0">
          <div className="border border-[#e7e8e9] bg-white rounded-tl-[32px] rounded-br-[32px] rounded-tr-none rounded-bl-none py-[36px] px-[34px] lg:px-[40px]">
            <ul className="flex flex-col m-0 p-0 list-none space-y-[22px]">
              {PAGES.map((p) => {
                const isActive = p.slug === currentPage.slug;
                return (
                  <li key={p.slug}>
                    <Link
                      href={`/pages/${p.slug}`}
                      className={`block text-[14px] leading-[22px] transition-colors duration-200 ${
                        isActive
                          ? "text-[#221f20] font-bold"
                          : "text-[#6c6d70] font-semibold hover:text-[#221f20]"
                      }`}
                    >
                      {p.sidebarLabel}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        {/* Right Main Policy / Q&A Content */}
        <div className="w-full flex-1 min-w-0">
          {/* Mobile Navigation Selector */}
          <div className="md:hidden mb-[28px] relative">
            <button
              type="button"
              onClick={() => setIsOpenMobileMenu(!isOpenMobileMenu)}
              className="w-full px-[20px] py-[13px] border border-[#e7e8e9] rounded-tl-[20px] rounded-br-[20px] bg-white text-[14px] font-semibold text-[#221f20] flex justify-between items-center outline-none cursor-pointer"
            >
              <span>{currentPage.sidebarLabel}</span>
              <i
                className={`fas fa-chevron-${
                  isOpenMobileMenu ? "up" : "down"
                } text-[#6c6d70] text-[12px]`}
              ></i>
            </button>

            {isOpenMobileMenu && (
              <div className="absolute top-[calc(100%+6px)] left-0 w-full border border-[#e7e8e9] rounded-tl-[24px] rounded-br-[24px] bg-white z-[20] py-[16px] px-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.06)] space-y-[14px]">
                {PAGES.map((p) => {
                  const isActive = p.slug === currentPage.slug;
                  return (
                    <Link
                      key={p.slug}
                      href={`/pages/${p.slug}`}
                      onClick={() => setIsOpenMobileMenu(false)}
                      className={`block text-[14px] leading-[20px] ${
                        isActive
                          ? "font-bold text-[#221f20]"
                          : "font-semibold text-[#6c6d70] hover:text-[#221f20]"
                      }`}
                    >
                      {p.sidebarLabel}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Page Title */}
          <h1 className="text-[20px] sm:text-[24px] font-semibold uppercase tracking-[0.5px] text-[#221f20] mb-[24px] leading-[1.4]">
            {currentPage.heading}
          </h1>

          {/* HTML Content or Interactive Q&A */}
          {currentPage.faqGroups ? (
            <div className="space-y-[32px]">
              {currentPage.faqGroups.map((group, gIdx) => (
                <section key={group.groupTitle}>
                  <h2 className="text-[15px] sm:text-[16px] font-bold uppercase text-[#221f20] mb-[16px] pb-[10px] border-b border-[#ebebeb]">
                    {group.groupTitle}
                  </h2>
                  <div className="divide-y divide-[#f0f0f0] border-b border-[#f0f0f0]">
                    {group.items.map((item, iIdx) => {
                      const faqKey = `${gIdx}-${iIdx}`;
                      const isOpen = !!openFaqKeys[faqKey];
                      return (
                        <div key={faqKey} className="py-[16px]">
                          <button
                            type="button"
                            onClick={() => toggleFaq(faqKey)}
                            className="w-full text-left flex items-start justify-between gap-[16px] bg-transparent border-0 p-0 cursor-pointer group"
                          >
                            <span className="text-[14px] sm:text-[15px] font-semibold text-[#221f20] group-hover:text-black leading-[1.6]">
                              {item.question}
                            </span>
                            <i
                              className={`fas fa-chevron-${
                                isOpen ? "up" : "down"
                              } text-[12px] text-[#6c6d70] mt-[6px] shrink-0 transition-transform`}
                            />
                          </button>
                          {isOpen && (
                            <p className="mt-[10px] mb-0 text-[14px] text-[#57585a] leading-[1.8] pr-[16px]">
                              {item.answer}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))}

              {/* Companion CTA Box */}
              <div className="mt-[36px] border border-[#e7e8e9] rounded-tl-[24px] rounded-br-[24px] p-[24px] sm:p-[28px] bg-[#fafafa] flex flex-col sm:flex-row sm:items-center justify-between gap-[16px]">
                <div>
                  <h3 className="text-[15px] font-semibold text-[#221f20] mb-[4px]">
                    Bạn vẫn còn câu hỏi cần giải đáp riêng?
                  </h3>
                  <p className="text-[13px] text-[#6c6d70] m-0">
                    Đội ngũ Chăm sóc Khách hàng của LUXE Fashion luôn sẵn sàng hỗ trợ miễn phí.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-[24px] h-[42px] bg-[#221f20] text-white text-[13px] font-semibold uppercase rounded-tl-[14px] rounded-br-[14px] border border-[#221f20] hover:bg-white hover:text-[#221f20] transition-colors shrink-0"
                >
                  Liên hệ ngay
                </Link>
              </div>
            </div>
          ) : (
            <div className="text-[14px] sm:text-[15px] text-[#3e3e3f] leading-[1.85]">
              <div
                dangerouslySetInnerHTML={{ __html: currentPage.content || "" }}
                className="
                  [&>h3]:font-semibold [&>h3]:text-[16px] sm:[&>h3]:text-[17px] [&>h3]:text-[#221f20] [&>h3]:mt-[28px] [&>h3]:mb-[12px] [&>h3]:uppercase
                  [&>p]:mb-[16px] [&>p]:text-[14px] sm:[&>p]:text-[15px] [&>p]:text-[#57585a]
                  [&>ul]:list-disc [&>ul]:pl-[22px] [&>ul]:mb-[20px] [&>ul]:space-y-[10px]
                  [&_li]:text-[14px] sm:[&_li]:text-[15px] [&_li]:text-[#57585a] [&_li]:leading-[1.8]
                  [&_strong]:font-semibold [&_strong]:text-[#221f20]
                "
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
