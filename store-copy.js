// Nội dung chữ cho App Store và Google Play. Dùng chung cho site/store.html (dán vào) và kiểm tra độ dài.
const DESCRIPTION = `MyFPL là ứng dụng dành cho sinh viên FPT Polytechnic, giúp bạn theo dõi việc học mọi lúc, mọi nơi ngay trên điện thoại.

LỊCH HỌC VÀ LỊCH THI
• Xem lịch hôm nay, theo tuần hoặc theo khoảng thời gian tùy chọn
• Biết ngay buổi học tiếp theo, phòng học, giảng viên và đường dẫn học trực tuyến
• Theo dõi trạng thái điểm danh của từng buổi học
• Lọc theo lớp, tìm kiếm theo tên môn, mã môn hoặc phòng học

BẢNG ĐIỂM VÀ LỊCH SỬ HỌC TẬP
• Điểm trung bình hệ 10 và hệ 4, số tín chỉ tích lũy
• Danh sách môn học theo khung chương trình kèm trạng thái từng môn
• Đầu điểm chi tiết và trọng số của từng lượt học

HỌC PHÍ
• Số dư ví học phí và ví ưu đãi
• Các khoản cần nộp và các khoản đã thanh toán
• Lịch sử giao dịch theo từng tháng

TIN TỨC VÀ THÔNG BÁO
• Bảng tin nhà trường theo nhóm: Học tập, Hoạt động, Học phí, Việc làm
• Thông báo quan trọng hiển thị ngay khi mở ứng dụng

HỖ TRỢ SINH VIÊN
• Câu hỏi thường gặp theo từng phòng ban
• Hotline hỗ trợ của từng cơ sở

Đăng nhập bằng tài khoản FE ID do nhà trường cấp.`;

const WHATS_NEW = 'Phiên bản MyFPL hoàn toàn mới: giao diện mới, xem lịch học và lịch thi theo ngày, tuần hoặc khoảng thời gian, bảng điểm, học phí, bảng tin và hỗ trợ sinh viên trong một ứng dụng.';

const STORE_COPY = {
  ios: [
    ['Tên ứng dụng', 30, 'MyFPL – FPT Polytechnic'],
    ['Phụ đề', 30, 'Lịch học, điểm và học phí'],
    ['Văn bản quảng cáo', 170, 'Xem lịch học, lịch thi, bảng điểm và học phí ngay trên điện thoại. Ứng dụng dành cho sinh viên FPT Polytechnic.'],
    ['Từ khóa', 100, 'fpt,poly,polytechnic,fpl,lịch học,thời khóa biểu,lịch thi,bảng điểm,học phí,sinh viên,fe id'],
    ['Mô tả', 4000, DESCRIPTION],
    ['Có gì mới', 4000, WHATS_NEW],
  ],
  play: [
    ['Tên ứng dụng', 30, 'MyFPL – FPT Polytechnic'],
    ['Mô tả ngắn', 80, 'Lịch học, lịch thi, bảng điểm và học phí cho sinh viên FPT Polytechnic.'],
    ['Mô tả đầy đủ', 4000, DESCRIPTION],
    ['Ghi chú phát hành', 500, WHATS_NEW],
  ],
};

if (typeof module !== 'undefined') module.exports = STORE_COPY;
