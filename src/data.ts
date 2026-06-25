/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BlogArticle, Project, CaseStudy, ServicePackage, TimelineEvent, FAQItem } from "./types";

export const BRAND_NAME = "Nguyen Minh";
export const BRAND_TITLE = "Website & Digital Marketing Strategist";

export const STATS = [
  { value: "8+", label: "Năm kinh nghiệm" },
  { value: "120+", label: "Dự án hoàn thành" },
  { value: "350%", label: "Tăng trưởng ROI trung bình" },
  { value: "50M+", label: "Traffic tự nhiên (SEO)" },
];

export const CORE_SERVICES = [
  {
    id: "web-dev",
    title: "Phát Triển Website Chuyên Nghiệp",
    icon: "Globe",
    description: "Thiết kế & lập trình website chuẩn SEO, tốc độ siêu tốc, tối ưu hóa tỷ lệ chuyển đổi cao. Website là tài sản số cốt lõi của doanh nghiệp.",
    subservices: [
      "Landing Page chuyển đổi cao",
      "Website giới thiệu doanh nghiệp",
      "Trang thương mại điện tử (E-commerce)",
      "Ứng dụng Web tùy chỉnh (Web App)",
      "Bảo trì & Tối ưu tốc độ tải trang"
    ]
  },
  {
    id: "seo-strategy",
    title: "Dịch Vụ SEO Tổng Thể",
    icon: "Search",
    description: "Đưa website của bạn lên top Google bền vững. Tạo dòng traffic tự nhiên miễn phí mỗi ngày, giảm tối đa sự phụ thuộc vào quảng cáo trả phí.",
    subservices: [
      "SEO Kỹ thuật (Technical SEO)",
      "SEO Địa phương (Local SEO Google Maps)",
      "Sáng tạo nội dung chuẩn SEO (Content SEO)",
      "Nghiên cứu từ khóa & Phân tích đối thủ",
      "Kiểm thử & Kiểm toán website chuyên sâu"
    ]
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing Toàn Diện",
    icon: "Megaphone",
    description: "Thiết lập hệ thống quảng cáo đa kênh hướng về Website. Tiếp cận đúng khách hàng mục tiêu thông qua phễu chuyển đổi thông minh.",
    subservices: [
      "Quảng cáo Google (Search, GDN, Performance Max)",
      "Quảng cáo Facebook & TikTok định hướng chuyển đổi",
      "Content Marketing & Email Marketing tự động",
      "Thiết lập hệ thống thu thập Lead tự động",
      "Tư vấn chiến lược Marketing tổng thể"
    ]
  },
  {
    id: "digital-transformation",
    title: "Chuyển Đổi Số & Ứng Dụng AI",
    icon: "Cpu",
    description: "Số hóa quy trình vận hành và ứng dụng AI vào kinh doanh. Tự động hóa việc chăm sóc khách hàng, tối ưu hóa năng suất nhân sự.",
    subservices: [
      "Tư vấn & Triển khai hệ thống CRM/ERP",
      "Tự động hóa quy trình làm việc (Automation)",
      "Tích hợp trợ lý ảo AI chăm sóc khách hàng 24/7",
      "Quản trị dữ liệu khách hàng tập trung (CDP)",
      "Đào tạo tư duy số cho doanh nghiệp"
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "proj-1",
    slug: "website-thuong-mai-dien-tu-noithat",
    title: "Hệ Thống Thương Mại Điện Tử & SEO Nội Thất Cao Cấp",
    description: "Tái cấu trúc trải nghiệm người dùng, thiết kế website chuẩn SEO và tối ưu hóa tỷ lệ chuyển đổi cho thương hiệu nội thất cao cấp.",
    category: "website",
    categoryLabel: "Phát Triển Website",
    clientName: "Nội Thất CozyHome",
    industry: "Bán lẻ nội thất",
    techStack: ["React", "Tailwind CSS", "Node.js", "PostgreSQL", "Google Cloud"],
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800",
    details: {
      problem: "Doanh nghiệp phụ thuộc 100% vào quảng cáo Facebook. Chi phí quảng cáo tăng vọt, tỷ lệ chốt đơn thấp do khách hàng không thể xem chi tiết danh mục 500+ sản phẩm một cách chuyên nghiệp. Không có thương hiệu số vững chắc.",
      analysis: "Khách hàng mua nội thất cao cấp cần sự tin tưởng cực lớn. Họ muốn xem hình ảnh chất lượng cao, thông số kỹ thuật, bảo hành và nguồn gốc rõ ràng. Quảng cáo Facebook chỉ đáp ứng được phần ngọn (nhận diện tức thời) nhưng thiếu chiều sâu để thuyết phục.",
      solution: "Xây dựng website thương mại điện tử chuyên nghiệp, tốc độ tải trang dưới 1.5s, tích hợp bộ lọc sản phẩm thông minh. Đồng thời thực hiện chiến dịch SEO tổng thể đánh vào các từ khóa giải pháp không gian sống.",
      implementation: "Ứng dụng công nghệ React kết hợp tối ưu hình ảnh tự động. Thiết kế giao diện bento sang trọng. Viết 100+ bài viết tư vấn bố trí nội thất theo chuẩn SEO.",
      results: [
        "Doanh thu tăng 180% sau 6 tháng ra mắt website",
        "Tiết kiệm 45% ngân sách quảng cáo nhờ dòng khách hàng tự nhiên từ SEO",
        "Tỷ lệ chuyển đổi (CR) trên website đạt 3.2% (trung bình ngành là 1.5%)",
        "Đạt top 3 Google cho hơn 150 từ khóa thương mại lớn"
      ]
    }
  },
  {
    id: "proj-2",
    slug: "seo-tong-the-y-khoa-care",
    title: "Chiến Dịch SEO Tổng Thể Phòng Khám Đa Khoa Sài Gòn",
    description: "Đưa thương hiệu y khoa địa phương tiếp cận hàng triệu lượt tìm kiếm tự nhiên của người bệnh mỗi tháng bằng nội dung chất lượng cao.",
    category: "seo",
    categoryLabel: "SEO Services",
    clientName: "Phòng Khám Đa Khoa Tâm Trí",
    industry: "Y tế & Sức khỏe",
    techStack: ["WordPress", "RankMath SEO", "Google Search Console", "Ahrefs", "Google Maps Business"],
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
    details: {
      problem: "Phòng khám mới mở gặp khó khăn trong việc tìm kiếm bệnh nhân ổn định. Quảng cáo y tế trên Facebook/Google bị siết chặt chính sách và có chi phí rất cao. Khách hàng địa phương không biết tới phòng khám.",
      analysis: "Hành vi người bệnh là tìm kiếm triệu chứng và giải pháp trên Google khi họ có nhu cầu thực tế. Xây dựng uy tín chuyên môn thông qua nội dung y khoa chuẩn xác là chìa khóa then chốt.",
      solution: "Triển khai chiến dịch SEO tổng thể tập trung vào SEO Y khoa (E-E-A-T - Kinh nghiệm, Chuyên môn, Thẩm quyền, Độ tin cậy) cùng tối ưu hóa SEO Local Google Maps để thống trị tìm kiếm khu vực.",
      implementation: "Tối ưu hóa kỹ thuật website, chuẩn hóa Google Business Profile. Hợp tác cùng các bác sĩ của phòng khám để biên soạn 200+ bài viết tư vấn bệnh lý chuẩn khoa học.",
      results: [
        "Tăng lượng truy cập tự nhiên từ 0 lên 250,000 lượt click/tháng",
        "Đưa phòng khám lên Top 1 Google Maps khu vực cho tất cả dịch vụ cốt lõi",
        "Nhận trung bình 50+ cuộc gọi và lịch hẹn khám tự nhiên mỗi ngày qua website",
        "Chi phí có được một khách hàng (CAC) giảm đến 80% so với chạy ads thông thường"
      ]
    }
  },
  {
    id: "proj-3",
    slug: "digital-marketing-lead-gen-b2b",
    title: "Chiến Dịch Phễu Marketing Thu Hút Lead Doanh Nghiệp SaaS",
    description: "Xây dựng phễu nội dung giáo dục thị trường kết hợp quảng cáo Google Search hướng về landing page để thu thập lead B2B chất lượng.",
    category: "marketing",
    categoryLabel: "Digital Marketing",
    clientName: "WorkFlow Việt Nam",
    industry: "Công nghệ / Phần mềm B2B",
    techStack: ["Next.js", "Facebook Pixel", "Google Ads", "HubSpot CRM", "Zapier"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    details: {
      problem: "Sản phẩm phần mềm quản lý công việc có giá trị cao nhưng khó bán qua quảng cáo trực tiếp. Tỷ lệ đăng ký dùng thử cực kỳ thấp vì khách hàng chưa hiểu rõ giá trị.",
      analysis: "Khách hàng doanh nghiệp (B2B) không mua hàng theo cảm xúc. Họ cần một quá trình tìm hiểu, nuôi dưỡng lòng tin và nhận thấy nỗi đau quản trị được giải quyết.",
      solution: "Tạo ra các tài liệu hữu ích (Ebook, Checklist, Template) làm mồi thu hút (Lead Magnet). Quảng cáo đa kênh dẫn dắt người dùng về Landing Page nhận tài liệu, sau đó chạy phễu Email Marketing nuôi dưỡng tự động.",
      implementation: "Thiết kế Landing Page siêu tối ưu form đăng ký. Tích hợp Zapier để tự động đẩy dữ liệu về HubSpot CRM. Thiết lập kịch bản email 5 bước tự động gửi hàng tuần.",
      results: [
        "Thu thập thành công hơn 4,200 thông tin liên hệ chất lượng (SĐT, Email, Tên doanh nghiệp)",
        "Tỷ lệ chuyển đổi từ Lead sang lịch hẹn tư vấn Demo trực tiếp đạt 12.5%",
        "Tăng 150% số lượng hợp đồng trả phí ký kết mới trong vòng 3 tháng",
        "Xây dựng được hệ thống dữ liệu khách hàng thuộc quyền sở hữu vĩnh viễn"
      ]
    }
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "case-1",
    slug: "tu-vong-quang-cao-fb-den-he-thong-web-ben-vung",
    title: "Thoát Khỏi Bẫy Quảng Cáo Facebook: Hành Trình Sở Hữu Hệ Thống Khách Hàng Tự Động",
    excerpt: "Làm thế nào một doanh nghiệp bán lẻ thời trang thiết kế cắt giảm 70% ngân sách quảng cáo nhưng vẫn tăng trưởng ổn định nhờ website.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800",
    category: "Giải Pháp Doanh Nghiệp",
    challenge: "Chi phí quảng cáo Facebook tăng gấp 3 lần trong vòng 1 năm. Tài khoản quảng cáo liên tục bị khóa không rõ lý do. Doanh nghiệp rơi vào khủng hoảng đình trệ vì không có nguồn tiếp cận khách hàng nào khác.",
    rootCause: "Kinh doanh trên Facebook giống như xây nhà trên đất thuê. Thuật toán thay đổi, tài khoản bị khóa hay cạnh tranh khốc liệt đều nằm ngoài tầm kiểm soát của doanh nghiệp. Hơn nữa, việc không lưu trữ dữ liệu khách hàng khiến doanh nghiệp phải trả tiền quảng cáo nhiều lần để tiếp cận lại cùng một khách hàng cũ.",
    strategy: "Chuyển dịch trọng tâm kinh doanh sang 'Owned Media' (Kênh sở hữu). Website đóng vai trò là 'trụ sở chính', còn Facebook, Instagram, TikTok là các vệ tinh dẫn đường. Xây dựng tệp khách hàng trung thành thông qua tích hợp chương trình tích điểm ngay trên web.",
    implementation: "1. Thiết kế website thương hiệu thời trang tối ưu trải nghiệm mua sắm trên thiết bị di động.\n2. Thiết lập hệ thống tích điểm thành viên (Loyalty) bằng số điện thoại.\n3. Triển khai chiến dịch SEO thương hiệu và từ khóa ngách.",
    outcome: "Doanh số từ website hiện chiếm 65% tổng doanh thu của thương hiệu. Doanh nghiệp hoàn toàn chủ động, không còn lo lắng mỗi khi tài khoản Facebook bị bão. Tỷ lệ khách hàng mua lại lần 2 tăng lên 42% nhờ hệ thống chăm sóc tự động qua web.",
    lessonsLearned: [
      "Mạng xã hội là công cụ đưa khách hàng về, không phải là nơi lưu trữ tài sản số của bạn.",
      "Sở hữu tệp dữ liệu khách hàng (Customer Database) là tài sản quý giá nhất của một nhà bán lẻ.",
      "SEO là khoản đầu tư dài hạn mang lại lợi ích lũy tiến theo thời gian."
    ]
  },
  {
    id: "case-2",
    slug: "seo-doc-ton-traffic-tu-nhien",
    title: "Chiến Lược Thống Trị Từ Khóa Ngành Và Sức Mạnh Của SEO Dài Hạn",
    excerpt: "Phân tích cách một doanh nghiệp sản xuất bao bì công nghiệp thu hút các đơn hàng sỉ giá trị lớn hoàn toàn miễn phí từ Google.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800",
    category: "Chiến Lược SEO",
    challenge: "Doanh nghiệp sản xuất bao bì có tập khách hàng đặc thù là các công ty thu mua, quản lý chuỗi cung ứng. Quảng cáo thông thường cực kỳ lãng phí vì hiển thị đến sai đối tượng cá nhân mua lẻ.",
    rootCause: "Các đối tác mua sỉ luôn chủ động tìm kiếm nhà cung cấp trên Google bằng các từ khóa chuyên ngành rất cụ thể (ví dụ: 'sản xuất thùng carton 5 lớp xuất khẩu', 'báo giá bao bì PP dệt sỉ'). Doanh nghiệp lại chưa hề xuất hiện trên bản đồ tìm kiếm Google.",
    strategy: "Thực hiện chiến lược SEO bao phủ toàn bộ các từ khóa hành trình tìm kiếm của nhà mua hàng B2B. Tập trung tối đa vào SEO Local khu vực cụ cận các khu công nghiệp.",
    implementation: "1. Nghiên cứu bộ từ khóa B2B có lượng tìm kiếm tuy ít nhưng tỷ lệ chuyển đổi cực kỳ cao.\n2. Tối ưu cấu trúc website để hiển thị thông số nhà máy, năng lực sản xuất chuẩn xác.\n3. SEO Google Maps phòng giao dịch và nhà xưởng lên Top 1 khu vực.",
    outcome: "Sau 8 tháng, website đạt vị trí top 1-3 cho hơn 80% từ khóa mục tiêu. Doanh nghiệp nhận được từ 15-20 cuộc gọi/email yêu cầu báo giá sỉ mỗi tuần từ các nhà máy lớn mà không cần tốn một đồng chi phí quảng cáo nào.",
    lessonsLearned: [
      "Quảng cáo B2B cần đánh trúng hành vi chủ động tìm kiếm thay vì hiển thị thụ động trên mạng xã hội.",
      "Nội dung chuyên sâu, chứng minh được năng lực sản xuất thực tế có tỷ lệ chốt đơn sỉ cao gấp 5 lần thông tin quảng cáo thông thường.",
      "SEO Local cực kỳ quan trọng đối với các doanh nghiệp sản xuất và dịch vụ công nghiệp."
    ]
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "blog-1",
    slug: "ten-mien-va-hosting-la-gi-analog",
    title: "Giải Thích Bình Dân: Tên Miền (Domain) & Hosting Là Gì?",
    excerpt: "Nếu bạn vẫn mông lung về các thuật ngữ kỹ thuật, hãy đọc bài viết này để hiểu rõ bản chất website qua những ví dụ siêu thực tế đời thường.",
    content: `Chào các bạn, rất nhiều chủ doanh nghiệp khi gặp tôi thường hỏi những câu như: "Ủy Minh ơi, sao làm web lại có tiền mua tên miền với hosting hàng năm?", "Hai cái đó là cái gì mà thiếu nó là web không chạy được?".

Hôm nay, tôi sẽ giải thích cho bạn theo cách bình dân học vụ nhất, không dùng từ ngữ kỹ thuật đao to búa lớn.

Hãy tưởng tượng bạn đang muốn mở một **Cửa Hàng Kinh Doanh** ở ngoài đời thực:

### 1. Website chính là ngôi nhà/cửa hàng vật lý của bạn
Website là nơi trưng bày sản phẩm, treo biển hiệu, bố trí bàn ghế tiếp khách. Trên website, đó chính là giao diện, hình ảnh sản phẩm, các bài viết chia sẻ kiến thức của bạn.

### 2. Hosting chính là mảnh đất nơi bạn xây cửa hàng
Để xây dựng cửa hàng, bạn cần có một mảnh đất để đặt móng, dựng tường. 
* Trên Internet, mảnh đất đó chính là **Hosting** (không gian lưu trữ trên máy chủ). 
* Nếu không có đất (Hosting), bạn không có nơi nào để chứa hình ảnh, mã nguồn, bài viết của website cả.
* Bạn phải trả tiền thuê đất hàng tháng/hàng năm. Thuê mảnh đất rộng hơn, ở vị trí đường truyền truyền tải nhanh hơn (băng thông lớn) thì giá sẽ cao hơn.

### 3. Tên miền (Domain) chính là địa chỉ của cửa hàng
Khi cửa hàng đã xây xong trên mảnh đất đó, làm sao khách hàng tìm đến bạn? Họ cần một địa chỉ nhà rõ ràng, ví dụ: "Số 10, Đường Nguyễn Huệ, Quận 1".
* Trên Internet, địa chỉ đó chính là **Tên miền** (ví dụ: \`nguyenminh.vn\` hay \`cozyhome.com\`).
* Thay vì bắt khách hàng nhớ những dãy số IP phức tạp của máy chủ (tương tự như tọa độ kinh độ vĩ độ của mảnh đất), bạn mua một tên miền ngắn gọn, dễ nhớ để làm địa chỉ thương hiệu.

### 4. Source code (Mã nguồn) chính là thiết kế kiến trúc ngôi nhà
Mã nguồn là bản vẽ thiết kế, khung sắt thép cấu tạo nên ngôi nhà. Nếu bạn thuê thợ code giỏi, ngôi nhà sẽ kiên cố, cửa nẻo an toàn (bảo mật), hành lang rộng rãi đi lại mượt mà (tải trang nhanh).

---

### Bài học rút ra cho chủ doanh nghiệp:
* **Không thể có web nếu thiếu Tên Miền và Hosting**. 
* **Hãy tự sở hữu địa chỉ của mình**: Rất nhiều doanh nghiệp phó mặc cho đơn vị thiết kế web đứng tên mua hộ tên miền. Điều này cực kỳ nguy hiểm! Nếu xảy ra tranh chấp hoặc đơn vị đó ngừng hoạt động, bạn có thể mất vĩnh viễn địa chỉ thương hiệu của mình. Hãy yêu cầu bàn giao quyền quản lý tên miền chính chủ.
* **Đất tốt thì nhà mới vững**: Đừng ham rẻ thuê những hosting chất lượng kém, máy chủ liên tục bị sập khiến khách hàng không thể truy cập cửa hàng của bạn. Tốc độ tải trang chậm 1 giây sẽ làm giảm 7% tỷ lệ chuyển đổi mua hàng.

Hy vọng câu chuyện "Cửa hàng trên Internet" này đã giúp bạn hiểu rõ bản chất của một website!`,
    category: "digital-coffee",
    categoryLabel: "Cà Phê Số",
    publishedAt: "24 Tháng 6, 2026",
    readTime: "5 phút đọc",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800",
    author: {
      name: "Nguyễn Minh",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150",
      role: "Digital Asset Consultant"
    },
    tags: ["Website", "Hosting", "Domain", "Cơ Bản"]
  },
  {
    id: "blog-2",
    slug: "tai-sao-quang-cao-fb-ads-lai-sap-bay",
    title: "Tại Sao Chạy Quảng Cáo Facebook Hoài Mà Không Có Lời?",
    excerpt: "Lý giải tư duy đảo chiều: Tại sao việc đổ thêm tiền vào quảng cáo mà không tối ưu trải nghiệm đích đến (Website) chỉ làm bạn nghèo đi nhanh hơn.",
    content: `Hầu hết các chủ doanh nghiệp nhỏ hiện nay có chung một công thức kinh doanh trực tuyến:
**Nhập hàng về -> Tạo Fanpage Facebook -> Đổ tiền chạy quảng cáo tin nhắn (Messenger Ads) -> Thuê nhân viên trực page chốt đơn.**

Thời gian đầu, cách này có thể ra đơn rất tốt. Nhưng sau đó, bạn bắt đầu nhận ra một thực tế phũ phàng:
* Chi phí tin nhắn ngày càng đắt đỏ (từ 20k lên 80k, thậm chí 150k một tin nhắn).
* Khách nhắn tin hỏi giá rồi "lặn mất tăm", tỷ lệ chốt đơn giảm xuống dưới 5%.
* Tài khoản quảng cáo đột ngột bị khóa không lý do ngay giữa mùa cao điểm bán hàng.

Bạn nghĩ rằng: "Chắc do target chưa đúng đối tượng, chắc do nội dung chưa đủ giật gân, hoặc cần thuê một bên chạy ads khác giỏi hơn."

**Nhưng sự thật không phải như vậy.**

### 1. Bản chất của việc chạy quảng cáo Facebook là "Đi thuê đất"
Khi bạn kinh doanh hoàn toàn trên Fanpage, bạn đang xây dựng cửa hàng trên mảnh đất của Mark Zuckerberg. 
* Bạn không được sở hữu dữ liệu khách hàng thực sự (bạn chỉ có quyền nhắn tin với họ qua hộp thư Facebook, nếu trang bị khóa, bạn mất toàn bộ kết nối).
* Thuật toán hiển thị liên tục thay đổi. Facebook ưu tiên trải nghiệm của người dùng lướt feed chứ không ưu tiên việc bán hàng của bạn. Để tiếp cận lại chính những người đã thích trang của bạn, bạn vẫn phải trả tiền quảng cáo.

### 2. Hành vi mua hàng bộc phát vs Hành vi mua hàng có nghiên cứu
Quảng cáo Facebook hoạt động theo cơ chế **Hiển thị thụ động** (Interruptive Advertising). Khách hàng đang lướt mạng xã hội để giải trí thì quảng cáo của bạn đập vào mắt họ. 
* Tỷ lệ mua hàng lúc này hoàn toàn phụ thuộc vào cảm xúc nhất thời.
* Với những sản phẩm giá trị trung bình đến cao (trên 500,000 VND), khách hàng rất ít khi quyết định mua ngay lập tức qua tin nhắn. Họ sẽ thoát ra, lên Google tìm kiếm tên thương hiệu, đọc đánh giá, so sánh giá cả, thông số.
* Nếu doanh nghiệp của bạn không có một website chính thức để chứng minh độ uy tín chuyên nghiệp, khách hàng sẽ lập tức sang mua của đối thủ - những người có website rõ ràng, minh bạch.

### 3. Website là cái rổ hứng và chuyển đổi dòng Traffic
Hãy xem quảng cáo Facebook, TikTok hay Google là những dòng nước chảy. Nếu bạn không có website, bạn đang cố gắng hứng nước bằng bàn tay trần. Nước sẽ trôi tuột đi mất!
* Website chuẩn SEO chính là chiếc xô lớn vững chắc đón toàn bộ dòng nước traffic đó.
* Khi khách hàng từ Facebook bấm vào website, họ được dẫn dắt vào một kịch bản bán hàng chuyên nghiệp đã được thiết kế sẵn: Xem danh mục sản phẩm gọn gàng, đọc feedback khách hàng cũ, xem chứng chỉ chất lượng, đặt hàng nhanh chóng trong 3 bước mà không cần chờ đợi nhân viên tư vấn trả lời chat.
* Bạn có thể cài đặt mã theo dõi (Facebook Pixel, Google Tag) để tự động hiển thị quảng cáo bám đuôi (Retargeting) đúng sản phẩm họ vừa xem với chi phí cực kỳ rẻ, chỉ bằng 1/10 chi phí chạy quảng cáo tìm kiếm mới.

### Lời khuyên đảo ngược tư duy:
Đừng tăng ngân sách quảng cáo khi chưa có website. Hãy xây dựng một điểm đến uy tín trước, sau đó dùng quảng cáo để kéo người về điểm đến đó. Đó mới là chiến lược sở hữu tài sản số bền vững giúp doanh nghiệp của bạn tồn tại dài hạn.`,
    category: "reverse-thinking",
    categoryLabel: "Tư Duy Ngược",
    publishedAt: "20 Tháng 6, 2026",
    readTime: "7 phút đọc",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800",
    author: {
      name: "Nguyễn Minh",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150",
      role: "Digital Asset Consultant"
    },
    tags: ["Facebook Ads", "Tư Duy", "Quảng Cáo", "Chuyển Đổi"]
  },
  {
    id: "blog-3",
    slug: "xu-huong-seo-va-ai-nam-2026",
    title: "SEO Thời Đại AI: Đưa Doanh Nghiệp Lên Top Trong Kỷ Nguyên Tìm Kiếm Mới",
    excerpt: "Sự trỗi dậy của Gemini, ChatGPT Search có giết chết SEO truyền thống? Phân tích chiến lược thích ứng từ khóa thế hệ mới.",
    content: `Năm 2026, thế giới tìm kiếm đã thay đổi hoàn toàn với sự phổ biến của các công cụ tìm kiếm tích hợp AI (AI Search Engines) như Google Search Generative Experience (SGE), OpenAI Search, và Gemini. 

Rất nhiều người đặt câu hỏi: **"Liệu SEO có chết khi người dùng chỉ cần hỏi AI để lấy câu trả lời thay vì bấm vào các đường link website?"**

Câu trả lời là: **SEO không chết, nó chỉ tiến hóa lên một cấp độ mới sâu sắc hơn.** 

Nếu doanh nghiệp của bạn biết cách tối ưu hóa cho công cụ tìm kiếm AI (gọi là **AIO - AI Optimization** hay **GEO - Generative Engine Optimization**), bạn sẽ chiếm lĩnh thị phần khổng lồ từ những đối thủ vẫn đang làm SEO theo kiểu cũ kỹ lỗi thời.

### 1. AI lấy dữ liệu từ đâu để trả lời người dùng?
Bạn cần hiểu bản chất: AI không tự nghĩ ra kiến thức mới. 
* Chúng hoạt động bằng cách quét (crawl) hàng tỷ trang web chất lượng cao trên Internet, tổng hợp thông tin và đưa ra câu trả lời cho người dùng kèm theo các đường link dẫn nguồn (Citation Links).
* Nếu website của bạn cung cấp nội dung độc quyền, phân tích sâu sắc, có số liệu thực tế uy tín, AI sẽ trích dẫn bài viết của bạn làm nguồn tham khảo. Đây là dòng traffic chất lượng cực kỳ cao vì khách hàng bấm vào link dẫn nguồn là những người thực sự muốn tìm hiểu sâu.

### 2. Chuyển dịch từ 'Nồi lẩu từ khóa' sang 'Trải nghiệm thực tế' (E-E-A-T)
Thuật toán AI thế hệ mới cực kỳ thông minh. Những chiêu trò viết bài nhồi nhét từ khóa vô nghĩa, sao chép nội dung rồi xào nấu lại đã hoàn toàn bị loại bỏ.
Google và các hệ thống AI hiện tại cực kỳ đề cao tiêu chuẩn **E-E-A-T**:
* **Experience (Kinh nghiệm thực tế):** Nội dung phải thể hiện được trải nghiệm thực tế của người viết (hình ảnh tự chụp, video tự quay, case study thực tế của chính doanh nghiệp bạn).
* **Expertise (Chuyên môn):** Người viết có kiến thức chuyên sâu trong ngành hay không.
* **Authoritativeness (Thẩm quyền):** Website có danh tiếng uy tín được nhiều trang khác nhắc tới.
* **Trustworthiness (Độ tin cậy):** Sự minh bạch thông tin doanh nghiệp, chính sách bảo hành, thông tin liên hệ rõ ràng.

### 3. Chiến lược hành động thiết thực cho doanh nghiệp của bạn:
* **Xây dựng cấu trúc dữ liệu chuẩn (Schema Markup):** Giúp bot AI dễ dàng đọc hiểu cấu trúc website của bạn, nhận biết đâu là tên sản phẩm, giá bán, địa chỉ, đánh giá của khách hàng để hiển thị trực tiếp trên kết quả tìm kiếm AI.
* **Viết nội dung giải quyết vấn đề thực tế (Problem-Solving):** Thay vì chỉ giới thiệu sản phẩm của mình tốt thế nào, hãy tập trung giải quyết nỗi đau của khách hàng bằng những hướng dẫn chi tiết, phân tích so sánh khách quan.
* **Tối ưu hóa tìm kiếm bằng giọng nói (Voice Search):** Người dùng có xu hướng đặt câu hỏi đầy đủ khi trò chuyện với AI (ví dụ: "Ngân sách 10 triệu nên thiết kế website loại nào ở TP.HCM?") thay vì gõ từ khóa ngắn (ví dụ: "thiết kế web tphcm").

Hãy nhớ: AI là cơ hội lớn nhất trong thập kỷ này để các website nhỏ nhưng chất lượng vượt mặt các gã khổng lồ thiếu sự đổi mới sáng tạo. Hãy xây dựng tài sản số chuẩn chỉnh ngay hôm nay để đón đầu tương lai!`,
    category: "market-analysis",
    categoryLabel: "Phân Tích Thị Trường",
    publishedAt: "15 Tháng 6, 2026",
    readTime: "6 phút đọc",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800",
    author: {
      name: "Nguyễn Minh",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150",
      role: "Digital Asset Consultant"
    },
    tags: ["SEO", "AI", "Gemini", "Xu Hướng 2026"]
  }
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "pkg-landing",
    name: "Gói Landing Page Chuyển Đổi",
    price: "4.900.000",
    period: "Một lần",
    description: "Giải pháp hoàn hảo để chạy quảng cáo sản phẩm đơn lẻ, phễu lead magnet hoặc ra mắt chiến dịch ngắn hạn.",
    features: [
      "Giao diện thiết kế độc quyền theo thương hiệu",
      "Tối ưu UI/UX tăng tỷ lệ đăng ký mua hàng",
      "Tốc độ tải trang siêu nhanh (A+ GTMetrix)",
      "Tương thích 100% mọi thiết bị di động",
      "Tích hợp form đăng ký & kết nối CRM tự động",
      "Cài đặt mã theo dõi Facebook Pixel & Google Analytics",
      "Bàn giao toàn bộ source code & bảo hành 12 tháng"
    ],
    tag: "Chạy quảng cáo nhanh"
  },
  {
    id: "pkg-business",
    name: "Gói Website Doanh Nghiệp Chuẩn SEO",
    price: "12.500.000",
    period: "Một lần",
    description: "Xây dựng ngôi nhà số vững chắc, uy tín và chuyên nghiệp cho doanh nghiệp vừa và nhỏ.",
    features: [
      "Toàn bộ tính năng gói Landing Page",
      "Hệ thống trang con: Giới thiệu, Dịch vụ, Dự án, Tin tức, Liên hệ",
      "Hệ thống quản trị nội dung (CMS) dễ sử dụng",
      "Tối ưu hóa cấu trúc chuẩn SEO onpage 100%",
      "Tích hợp hệ thống bảo mật SSL cao cấp",
      "Tạo lập Google Business Profile & Google Maps chính chủ",
      "Đào tạo viết bài chuẩn SEO & vận hành website chuyên sâu",
      "Miễn phí Tên miền .com/.vn & Hosting 1 năm đầu"
    ],
    isPopular: true,
    tag: "Khuyên dùng cho SME"
  },
  {
    id: "pkg-seo",
    name: "Gói SEO Tổng Thể Đồng Hành",
    price: "15.000.000",
    period: "Tháng",
    description: "Chiến dịch tối ưu hóa toàn diện đưa hàng trăm từ khóa ngành lên top Google, xây dựng dòng traffic bền vững.",
    features: [
      "Phân tích kỹ thuật & sửa lỗi toàn bộ website",
      "Nghiên cứu bộ từ khóa giải quyết nỗi đau của khách hàng",
      "Sáng tạo 20-30 bài viết chuyên sâu chuẩn SEO mỗi tháng",
      "Tối ưu SEO Local (Bản đồ) phủ rộng khu vực",
      "Xây dựng liên kết thực thể (Entity) uy tín",
      "Báo cáo tiến độ chi tiết từ Google Search Console hàng tháng",
      "Cam kết tăng trưởng lượng truy cập tự nhiên theo lộ trình"
    ],
    tag: "Tăng trưởng dài hạn"
  },
  {
    id: "pkg-automation",
    name: "Hệ Thống Số Hóa & Tự Động Hóa Doanh Nghiệp",
    price: "24.900.000",
    period: "Một lần",
    description: "Tích hợp CRM, ứng dụng chatbot AI thông minh và tự động hóa toàn bộ phễu nuôi dưỡng khách hàng.",
    features: [
      "Kết nối website với hệ thống CRM (HubSpot, Lark Suite, v.v.)",
      "Thiết lập chatbot AI tư vấn bán hàng tự động trên Website & Messenger 24/7",
      "Xây dựng chuỗi Email nuôi dưỡng khách hàng tự động sau đăng ký",
      "Thiết lập quy trình tự động hóa chuyển thông tin Lead cho bộ phận Sales",
      "Tích hợp cổng thanh toán trực tuyến tự động",
      "Hỗ trợ cấu hình hệ thống & đào tạo nhân sự sử dụng trong 1 tháng"
    ],
    tag: "Chuyển đổi số toàn diện"
  }
];

export const TESTIMONIALS = [
  {
    id: "t-1",
    name: "Anh Trần Quốc Bảo",
    role: "Sáng lập CozyHome Decor",
    content: "Tôi từng nghĩ làm web rất tốn kém và không có tác dụng gì ngoài làm cảnh, nên cứ đổ tiền vào Facebook Ads. Cho đến khi gặp Minh, bạn ấy thay đổi hoàn toàn tư duy của tôi. Sau khi làm web và triển khai SEO theo lộ trình Minh đề xuất, doanh số của CozyHome đã tăng gấp đôi, đặc biệt là chúng tôi không còn bị động lo sợ mỗi lần tài khoản quảng cáo bị khóa nữa. Thực sự đáng đồng tiền bát gạo!",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "t-2",
    name: "Chị Nguyễn Mai Chi",
    role: "Giám đốc vận hành Phòng Khám Đa Khoa Tâm Trí",
    content: "Minh là một chuyên gia có tâm và có tầm. Bạn ấy không vẽ vời các dịch vụ đắt tiền mà đi thẳng vào phân tích hành vi của bệnh nhân để tối ưu SEO Local và SEO y tế. Chỉ sau 6 tháng, phòng khám của chúng tôi đã trở thành địa chỉ uy tín hàng đầu trên Google Maps khu vực Sài Gòn, lượng bệnh nhân đặt lịch hẹn trực tiếp từ web cực kỳ đều đặn.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "t-3",
    name: "Anh Hoàng Hải",
    role: "CEO WorkFlow SaaS",
    content: "Hệ thống phễu thu thập lead tự động mà Minh thiết lập hoạt động cực kỳ mượt mà. Trước đây, nhân viên chúng tôi phải lưu thông tin khách thủ công từ tin nhắn rất lộn xộn. Giờ đây mọi thứ tự động đẩy về CRM, kịch bản email chăm sóc tự động gửi đi giúp tỷ lệ chuyển đổi sales demo tăng vọt lên 12%. Cảm ơn Minh rất nhiều!",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150"
  }
];

export const FAQS: FAQItem[] = [
  {
    category: "Website",
    question: "Thời gian hoàn thành một dự án thiết kế website thường mất bao lâu?",
    answer: "Đối với Landing Page đơn giản, thời gian hoàn thành từ 3 - 5 ngày làm việc. Đối với Website giới thiệu Doanh nghiệp chuyên sâu hoặc trang Thương mại điện tử, thời gian trung bình từ 15 - 25 ngày làm việc (bao gồm các bước nghiên cứu UI/UX, lập trình mã nguồn, tối ưu hóa tốc độ và cấu trúc chuẩn SEO)."
  },
  {
    category: "SEO",
    question: "Làm SEO bao lâu thì website bắt đầu lên top Google và có khách hàng tự nhiên?",
    answer: "SEO là một quá trình đầu tư dài hạn và bền vững. Thông thường, bạn sẽ bắt đầu nhận thấy sự thay đổi tích cực về thứ hạng từ khóa sau 2 - 3 tháng triển khai. Để đạt được lượng truy cập tự nhiên ổn định và thống trị các từ khóa có độ cạnh tranh cao, chiến dịch cần kéo dài từ 6 - 9 tháng. Tuy lâu hơn chạy quảng cáo ăn liền, nhưng một khi đã lên top, website sẽ mang lại khách hàng hoàn toàn miễn phí 24/7 trong nhiều năm sau đó."
  },
  {
    category: "Chi phí",
    question: "Sau khi bàn giao website, tôi có phải trả thêm chi phí phát sinh nào khác không?",
    answer: "Nguyen Minh cam kết bàn giao website trọn gói, không có bất kỳ chi phí phát sinh ẩn nào khác. Chi phí duy nhất bạn cần duy trì hàng năm là phí gia hạn Tên miền (Domain) và không gian máy chủ (Hosting) trả cho nhà cung cấp (thường dao động khoảng 1.5M - 3M tùy cấu hình). Bạn hoàn toàn làm chủ vĩnh viễn source code của website sau khi hoàn thành."
  },
  {
    category: "Digital Marketing",
    question: "Tôi có cần tự chuẩn bị nội dung, hình ảnh trước khi thiết kế web không?",
    answer: "Nếu bạn đã có sẵn tài liệu, điều đó rất tốt. Tuy nhiên, nếu bạn chưa có gì cả, Nguyen Minh sẽ hỗ trợ khảo sát sản phẩm dịch vụ, nghiên cứu nỗi đau khách hàng của bạn để tự biên soạn toàn bộ nội dung (Copywriting chuẩn SEO) và thiết kế hình ảnh, banner chuyên nghiệp cho website của bạn từ A đến Z."
  },
  {
    category: "Chuyển đổi số",
    question: "Ứng dụng AI vào website có phức tạp và làm chậm tốc độ của trang web không?",
    answer: "Hoàn toàn không. Trợ lý ảo AI và hệ thống tự động hóa được tích hợp dưới dạng nền tảng API đám mây hoặc nhúng widget gọn nhẹ chạy bất đồng bộ, do đó không làm ảnh hưởng đến tốc độ tải trang của website. Việc quản lý cuộc hội thoại rất trực quan thông qua giao diện ứng dụng di động cực kỳ đơn giản."
  }
];

export const CAREER_TIMELINE: TimelineEvent[] = [
  {
    year: "2018 - 2020",
    title: "Chuyên viên SEO & Content Specialist",
    subtitle: "Vingroup / VinCommerce",
    description: "Nghiên cứu hành vi người dùng, tối ưu cấu trúc nội dung chuẩn SEO cho các dự án thương mại lớn giúp tăng trưởng hàng triệu lượt truy cập hàng tháng."
  },
  {
    year: "2020 - 2022",
    title: "Trưởng phòng Kỹ thuật UI/UX & Web Development",
    subtitle: "Agency Marketing Toàn Cầu tại TP.HCM",
    description: "Quản lý đội ngũ phát triển ứng dụng web, định hướng phong cách thiết kế bento tối giản hiện đại và lập trình tối ưu hóa chuyển đổi số cho hơn 80+ SME."
  },
  {
    year: "2022 - Nay",
    title: "Chuyên gia Tư vấn Chuyển Đổi Số & Thương Hiệu Cá Nhân",
    subtitle: "Nguyen Minh Digital Asset Consulting",
    description: "Đồng hành trực tiếp cùng các chủ doanh nghiệp xây dựng tài sản số (Website, SEO, Tự động hóa) bền vững, thoát khỏi sự phụ thuộc hoàn toàn vào mạng xã hội đi thuê."
  }
];

export const SKILLS_LIST = [
  { name: "Thiết kế UI/UX & Figma", percentage: 95 },
  { name: "Lập trình ReactJS / Vite / Tailwind", percentage: 90 },
  { name: "SEO Tổng Thể & SEO Local (Maps)", percentage: 98 },
  { name: "Quảng cáo Google / Facebook / TikTok Ads", percentage: 88 },
  { name: "Tự động hóa quy trình (Zapier, CRM Integration)", percentage: 85 },
  { name: "Ứng dụng Generative AI & Prompt Engineering", percentage: 92 },
];
