/**
 * Dịch vụ và quy trình — phần trả lời câu "studio nhận làm gì, làm thế nào".
 *
 * Bốn dịch vụ lấy đúng theo menu Dịch vụ của website cũ.
 * `body` là MÔ TẢ NHÁP: site cũ không còn trang mô tả, nên đây chỉ là diễn giải chung
 * của từng hạng mục, ghép từ chính các bước trong PROCESS bên dưới. Studio cần đọc lại
 * và sửa theo phạm vi thật trước khi lên production.
 * `short` là nhãn một-hai chữ cho hàng dịch vụ trên điện thoại (4 ô / 375px).
 */
export const SERVICES = [
  {
    slug: 'thiet-ke-kien-truc',
    num: '01',
    label: 'Thiết kế kiến trúc',
    short: 'Kiến trúc',
    body: 'Mặt bằng công năng, hình khối, phối cảnh 3D và bản vẽ kiến trúc cho công trình xây mới hoặc cải tạo.',
  },
  {
    slug: 'thiet-ke-noi-that',
    num: '02',
    label: 'Thiết kế nội thất',
    short: 'Nội thất',
    body: 'Bố trí không gian, vật liệu, ánh sáng và đồ nội thất cho từng phòng, kèm phối cảnh 3D.',
  },
  {
    slug: 'thiet-ke-landscape',
    num: '03',
    label: 'Thiết kế sân vườn',
    short: 'Sân vườn',
    body: 'Sân vườn, cây xanh, lối đi và mặt nước quanh công trình.',
  },
  {
    slug: 'thi-cong-xay-dung',
    num: '04',
    label: 'Thi công xây dựng',
    short: 'Thi công',
    body: 'Thi công theo hồ sơ thiết kế, có dự toán và tiến độ trước khi khởi công.',
  },
] as const;

/** Bốn giai đoạn lớn. Thứ tự khai báo là thứ tự trên trang. */
export const PROCESS_PHASES = [
  { slug: 'khao-sat', label: 'Khảo sát' },
  { slug: 'y-tuong', label: 'Ý tưởng' },
  { slug: 'ky-thuat', label: 'Hồ sơ kỹ thuật' },
  { slug: 'thi-cong', label: 'Thi công' },
] as const;

export type ProcessPhase = (typeof PROCESS_PHASES)[number]['slug'];

interface ProcessStep {
  /** Hai chữ số để cột số không nhảy chiều rộng. */
  num: string;
  title: string;
  body: string;
  phase: ProcessPhase;
}

export const PROCESS: readonly ProcessStep[] = [
  {
    num: '01',
    title: 'Tư vấn nhu cầu',
    body: 'Lắng nghe mong muốn, ngân sách và phong cách sống của gia chủ.',
    phase: 'khao-sat',
  },
  {
    num: '02',
    title: 'Khảo sát hiện trạng',
    body: 'Đánh giá mặt bằng, hướng nắng, hướng gió và kết cấu.',
    phase: 'khao-sat',
  },
  {
    num: '03',
    title: 'Đề xuất ý tưởng',
    body: 'Bảng ý tưởng, mặt bằng công năng, định hướng vật liệu.',
    phase: 'y-tuong',
  },
  {
    num: '04',
    title: 'Thiết kế sơ bộ',
    body: 'Hình khối, phối cảnh sơ bộ, chốt phương án cùng gia chủ.',
    phase: 'y-tuong',
  },
  {
    num: '05',
    title: 'Thiết kế chi tiết',
    body: 'Bản vẽ kiến trúc, nội thất, kỹ thuật và hồ sơ triển khai.',
    phase: 'ky-thuat',
  },
  {
    num: '06',
    title: 'Báo giá & tiến độ',
    body: 'Dự toán chi tiết và kế hoạch thi công trước khi khởi công.',
    phase: 'ky-thuat',
  },
  {
    num: '07',
    title: 'Thi công',
    body: 'Kiểm soát chất lượng, tiến độ, vật liệu và an toàn.',
    phase: 'thi-cong',
  },
  {
    num: '08',
    title: 'Nghiệm thu & bàn giao',
    body: 'Kiểm tra từng hạng mục, hoàn thiện và bàn giao.',
    phase: 'thi-cong',
  },
];

/**
 * 4 giai đoạn kèm dải số bước ("01–02") — bản tóm tắt cho trang chủ.
 * Ghép ở đây để bản tóm tắt và bản 8 bước không bao giờ lệch nhau.
 */
export const PROCESS_BY_PHASE = PROCESS_PHASES.map((phase) => {
  const steps = PROCESS.filter((step) => step.phase === phase.slug);
  const first = steps[0]?.num ?? '';
  const last = steps[steps.length - 1]?.num ?? '';

  return { ...phase, steps, range: first === last ? first : `${first}–${last}` };
});
