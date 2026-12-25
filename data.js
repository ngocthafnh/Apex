/* =====================================================================
   NỘI DUNG DỰ ÁN, TIN TỨC, TUYỂN DỤNG
   Sửa file này: danh sách và trang chi tiết sẽ tự cập nhật.

   Ảnh: ghi tên trong bảng IMAGES, hoặc đường dẫn file của bạn,
   ví dụ image: 'assets/du-an/nha-may-1.jpg'
   ===================================================================== */
const IMAGES = {
  museum: '1487958449943-2429e8be8625', team: '1541888946425-d81bb19240f5', drawing: '1503387762-592deb58ef4e',
  towers: '1486406146926-c627a92ad1ab', cranes: '1565008447742-97f6f38c985c', glass: '1511818966892-d7d671e672a2',
  office: '1497366754035-f200968a6e72', rebar: '1504307651254-35680f356dfd', weld: '1504917595217-d4dc5ebe6122',
  apartment: '1545324418-cc1a3fa10c00', resort: '1566073771259-6a8506099945', city: '1477959858617-67f85cf4f1df',
  warehouse: '1586528116311-ad8dd3c8310d', hospital: '1519494026892-80bbd2d6fd0d', house: '1600585154340-be6161a56a0c',
  factory: '1581091226825-a6a2a5aee158'
};

const CATEGORIES = { 'cong-nghiep': 'Công nghiệp', 'dan-dung': 'Dân dụng', 'ha-tang': 'Hạ tầng kỹ thuật' };

/* ---------- DỰ ÁN ----------
   location, scale, year: để trống ('') sẽ hiện "Đang cập nhật"
   home: true  -> hiện ở trang chủ
   wide: true  -> thẻ rộng gấp đôi                                      */
const PROJECTS = [
  {
    id: 'nha-may-cong-nghiep', cat: 'cong-nghiep', label: 'Công nghiệp', name: 'Nhà máy và công trình công nghiệp',
    image: 'cranes', gallery: ['rebar', 'factory', 'weld'], wide: true, home: true, location: '', scale: '', year: '',
    summary: 'Thiết kế nhà xưởng bám theo dây chuyền sản xuất, dễ mở rộng và an toàn khi vận hành.',
    challenge: 'Nhà máy phải phục vụ quy trình sản xuất hiện tại và vẫn còn chỗ cho công suất tăng thêm. Mặt bằng, kết cấu và hệ thống kỹ thuật vì vậy cần được tính cùng nhau ngay từ phương án đầu tiên.',
    focus: [['Mặt bằng và dây chuyền', 'Tổ chức luồng người, luồng vật liệu và khu phụ trợ.'], ['Kết cấu', 'Chọn nhịp, bước cột và tải trọng sàn theo thiết bị.'], ['Cơ điện', 'Cấp điện, thông gió, cấp thoát nước và phòng cháy chữa cháy.']]
  },
  {
    id: 'trung-tam-central', cat: 'dan-dung', label: 'Thương mại', name: 'Trung tâm Central',
    image: 'towers', gallery: ['glass', 'office', 'team'], location: '', scale: '', year: '',
    summary: 'Công trình thương mại cần mặt bằng linh hoạt và hệ thống kỹ thuật vận hành ổn định.',
    challenge: 'Không gian thương mại thay đổi khách thuê theo thời gian. Lưới cột, trục kỹ thuật và lối thoát hiểm cần đủ linh hoạt để chia lại mà không phải cải tạo lớn.',
    focus: [['Kiến trúc', 'Mặt đứng, giao thông đứng và luồng khách.'], ['Kết cấu', 'Nhịp lớn cho khu bán lẻ, tầng hầm để xe.'], ['Cơ điện', 'Điều hòa trung tâm, thang máy và phòng cháy chữa cháy.']]
  },
  {
    id: 'khach-san-nghi-duong', cat: 'dan-dung', label: 'Nghỉ dưỡng', name: 'Khách sạn và khu nghỉ dưỡng',
    image: 'resort', gallery: ['house', 'glass', 'drawing'], location: '', scale: '', year: '',
    summary: 'Cân bằng trải nghiệm của khách lưu trú với hậu cần vận hành phía sau.',
    challenge: 'Khách cần sự riêng tư và cảnh quan, còn đội vận hành cần lối phục vụ ngắn và tách biệt. Hai luồng này phải được giải quyết ngay trên tổng mặt bằng.',
    focus: [['Tổng mặt bằng', 'Hướng nhìn, cảnh quan và phân khu chức năng.'], ['Vật liệu', 'Độ bền với nắng, mưa và môi trường ven biển.'], ['Cơ điện', 'Nước nóng, xử lý nước thải và hồ bơi.']]
  },
  {
    id: 'nha-kho-hau-can', cat: 'cong-nghiep', label: 'Công nghiệp', name: 'Nhà máy hậu cần, nhà kho',
    image: 'warehouse', gallery: ['factory', 'cranes', 'rebar'], wide: true, location: '', scale: '', year: '',
    summary: 'Nhà kho được thiết kế theo cách hàng hóa di chuyển, từ cửa nhập đến cửa xuất.',
    challenge: 'Chiều cao kệ, loại xe nâng và số cửa xuất nhập quyết định hình khối công trình. Sàn phải đủ phẳng và chịu được tải tập trung dưới chân kệ.',
    focus: [['Công năng', 'Bố trí khu nhập, lưu trữ, soạn hàng và xuất.'], ['Nền và sàn', 'Xử lý nền đất, sàn chịu tải và khe co giãn.'], ['Phòng cháy', 'Hệ chữa cháy phù hợp chiều cao và loại hàng.']]
  },
  {
    id: 'cong-trinh-van-phong', cat: 'dan-dung', label: 'Văn phòng', name: 'Công trình văn phòng',
    image: 'office', gallery: ['towers', 'glass', 'drawing'], home: true, location: '', scale: '', year: '',
    summary: 'Không gian làm việc đủ sáng, dễ chia lại và tiết kiệm năng lượng.',
    challenge: 'Văn phòng cần tận dụng ánh sáng tự nhiên mà không hấp thụ quá nhiều nhiệt, đồng thời cho phép thay đổi bố trí khi đội ngũ thay đổi.',
    focus: [['Kiến trúc', 'Chiều sâu sàn, che nắng và khu chức năng chung.'], ['Cơ điện', 'Điều hòa chia vùng, chiếu sáng và mạng dữ liệu.'], ['Vận hành', 'Dễ tiếp cận để bảo trì thiết bị.']]
  },
  {
    id: 'nha-o', cat: 'dan-dung', label: 'Dân dụng', name: 'Công trình nhà ở',
    image: 'house', gallery: ['museum', 'drawing', 'resort'], home: true, location: '', scale: '', year: '',
    summary: 'Phương án nhà ở bám sát nếp sinh hoạt của gia chủ và ngân sách thực tế.',
    challenge: 'Mỗi gia đình có thói quen sinh hoạt khác nhau. Thiết kế cần bắt đầu từ cách gia chủ sống, rồi mới đến hình thức.',
    focus: [['Kiến trúc', 'Thông gió, lấy sáng và riêng tư giữa các phòng.'], ['Kết cấu', 'Phương án móng theo địa chất khu đất.'], ['Chi phí', 'Dự toán theo từng hạng mục để dễ điều chỉnh.']]
  },
  {
    id: 'chung-cu', cat: 'dan-dung', label: 'Dân dụng', name: 'Chung cư',
    image: 'apartment', gallery: ['city', 'towers', 'team'], location: '', scale: '', year: '',
    summary: 'Căn hộ hợp lý, hành lang thoáng và hạ tầng kỹ thuật đủ cho toàn bộ cư dân.',
    challenge: 'Cần cân bằng giữa số căn, chất lượng ở và yêu cầu pháp lý về mật độ, chỗ đậu xe, thoát nạn.',
    focus: [['Mặt bằng', 'Lõi thang, hành lang và loại căn hộ.'], ['Kết cấu', 'Hệ chịu lực cho nhà nhiều tầng và tầng hầm.'], ['Pháp lý', 'Chỉ tiêu quy hoạch và thẩm duyệt phòng cháy.']]
  },
  {
    id: 'ha-tang-do-thi', cat: 'ha-tang', label: 'Hạ tầng', name: 'Hạ tầng đô thị',
    image: 'city', gallery: ['cranes', 'rebar', 'team'], wide: true, home: true, location: '', scale: '', year: '',
    summary: 'Đường, thoát nước, cấp điện và chiếu sáng được tính đồng bộ cho cả khu.',
    challenge: 'Hạ tầng ngầm của nhiều ngành chồng lên nhau trên cùng một tuyến. Phối hợp sớm giúp tránh đào lên làm lại.',
    focus: [['Giao thông', 'Mặt cắt đường, cao độ và tổ chức lưu thông.'], ['Thoát nước', 'Nước mưa, nước thải và chống ngập.'], ['Phối hợp', 'Bản vẽ tổng hợp các tuyến ống, cáp ngầm.']]
  },
  {
    id: 'benh-vien', cat: 'dan-dung', label: 'Y tế', name: 'Bệnh viện',
    image: 'hospital', gallery: ['glass', 'office', 'drawing'], location: '', scale: '', year: '',
    summary: 'Luồng bệnh nhân, nhân viên và vật tư được tách rõ để vận hành an toàn.',
    challenge: 'Bệnh viện có yêu cầu kỹ thuật dày đặc: phòng sạch, khí y tế, nguồn điện dự phòng. Kiểm soát nhiễm khuẩn chi phối cách bố trí mặt bằng.',
    focus: [['Công năng', 'Một chiều giữa khu sạch và khu bẩn.'], ['Cơ điện', 'Khí y tế, áp suất phòng và điện dự phòng.'], ['Vật liệu', 'Bề mặt dễ vệ sinh, chịu hóa chất.']]
  },
  {
    id: 'day-chuyen-dien-tu', cat: 'cong-nghiep', label: 'Công nghiệp', name: 'Dây chuyền lắp ráp điện tử',
    image: 'factory', gallery: ['warehouse', 'office', 'drawing'], location: '', scale: '', year: '',
    summary: 'Môi trường sản xuất kiểm soát bụi, tĩnh điện, nhiệt độ và độ ẩm.',
    challenge: 'Sản phẩm điện tử nhạy với bụi và tĩnh điện. Lớp vỏ, sàn và hệ điều hòa phải được thiết kế theo cấp sạch yêu cầu.',
    focus: [['Phòng sạch', 'Phân cấp sạch và chốt gió.'], ['Sàn', 'Sàn chống tĩnh điện, giảm rung.'], ['Cơ điện', 'Điều hòa chính xác, khí nén và nguồn ổn định.']]
  },
  {
    id: 'ha-tang-nha-may', cat: 'ha-tang', label: 'Hạ tầng', name: 'Hạ tầng kỹ thuật nhà máy',
    image: 'weld', gallery: ['factory', 'rebar', 'cranes'], location: '', scale: '', year: '',
    summary: 'Trạm điện, bể nước, xử lý nước thải và đường nội bộ phục vụ sản xuất liên tục.',
    challenge: 'Phần hạ tầng ít được chú ý nhưng quyết định nhà máy có chạy ổn định hay không. Công suất cần tính cả giai đoạn mở rộng.',
    focus: [['Năng lượng', 'Trạm biến áp và nguồn dự phòng.'], ['Nước', 'Cấp nước, chữa cháy và xử lý nước thải.'], ['Kết nối', 'Đấu nối với hạ tầng khu công nghiệp.']]
  },
  {
    id: 'ha-tang-khu-cong-nghiep', cat: 'ha-tang', label: 'Hạ tầng', name: 'Hạ tầng khu công nghiệp',
    image: 'rebar', gallery: ['city', 'team', 'cranes'], location: '', scale: '', year: '',
    summary: 'San nền, giao thông và mạng kỹ thuật chuẩn bị sẵn cho các nhà máy thứ cấp.',
    challenge: 'Khu công nghiệp được lấp đầy theo từng đợt. Hạ tầng cần phân kỳ hợp lý để đầu tư không bị dàn trải.',
    focus: [['San nền', 'Cao độ, khối lượng đào đắp và thoát nước.'], ['Giao thông', 'Đường cho xe tải trọng lớn.'], ['Phân kỳ', 'Đầu tư theo tiến độ thu hút khách thuê.']]
  }
];

/* ---------- TIN TỨC ----------
   Bài viết mẫu. body: mỗi mục gồm tiêu đề nhỏ và các đoạn văn.        */
const POSTS = [
  {
    id: 'phoi-hop-thiet-ke-som', kind: 'Góc chuyên môn', image: 'drawing', date: '',
    title: 'Phối hợp thiết kế sớm giúp dự án kiểm soát rủi ro tốt hơn',
    summary: 'Những điểm cần lưu ý khi kết nối kiến trúc, kết cấu và hệ thống kỹ thuật ngay từ đầu.',
    body: [
      ['Vì sao xung đột thường lộ ra muộn', ['Khi mỗi bộ môn làm việc trên bản vẽ riêng, ống gió đi xuyên dầm hay trần thiếu chiều cao thường chỉ được phát hiện ngoài công trường. Lúc đó, sửa chữa tốn cả tiền lẫn thời gian.']],
      ['Những việc nên chốt ngay từ ý tưởng', ['Chiều cao tầng, vị trí trục kỹ thuật, phòng máy và tải trọng thiết bị lớn nên được thống nhất trước khi triển khai hồ sơ chi tiết.', 'Một buổi rà soát chung định kỳ giữa kiến trúc, kết cấu và cơ điện giúp quyết định được ghi lại rõ ràng.']],
      ['Vai trò của mô hình BIM', ['Mô hình ba chiều cho phép phát hiện va chạm giữa các hệ thống trước khi thi công và giúp chủ đầu tư dễ hình dung phương án hơn.']]
    ]
  },
  {
    id: 'chuan-bi-du-an-nha-may', kind: 'Hoạt động', image: 'warehouse', date: '',
    title: 'Chuẩn bị dự án nhà máy: các bước phối hợp ban đầu',
    summary: 'Phối hợp sớm giữa chủ đầu tư, đơn vị tư vấn và nhà thầu giúp làm rõ phạm vi triển khai.',
    body: [
      ['Làm rõ nhu cầu sản xuất', ['Công suất, dây chuyền, số ca làm việc và kế hoạch mở rộng là dữ liệu đầu vào của toàn bộ thiết kế.']],
      ['Khảo sát khu đất và pháp lý', ['Cần kiểm tra địa chất, cao độ, điểm đấu nối hạ tầng và các chỉ tiêu xây dựng của khu công nghiệp trước khi lập phương án.']],
      ['Thống nhất phạm vi và tiến độ', ['Một bảng phân công rõ ai cung cấp thông tin gì, vào lúc nào, giúp hạn chế việc chờ đợi lẫn nhau.']]
    ]
  },
  {
    id: 'lap-ke-hoach-tien-do', kind: 'Kiến thức', image: 'cranes', date: '',
    title: 'Ba nguyên tắc lập kế hoạch tiến độ công trình',
    summary: 'Lập mốc bàn giao hợp lý giúp các bên phối hợp chủ động và hiệu quả.',
    body: [
      ['Chia mốc theo sản phẩm bàn giao', ['Mỗi mốc nên gắn với một kết quả kiểm tra được, ví dụ hoàn thành móng, thay vì một tỷ lệ phần trăm chung chung.']],
      ['Xác định đường găng', ['Những công việc nối tiếp nhau quyết định ngày hoàn thành cần được theo dõi sát nhất.']],
      ['Tính đến thời tiết và vật tư', ['Mùa mưa và thời gian đặt hàng thiết bị nên được đưa vào kế hoạch ngay từ đầu.']]
    ]
  },
  {
    id: 'vat-lieu-ben-vung', kind: 'Góc chuyên môn', image: 'glass', date: '',
    title: 'Thiết kế bền vững bắt đầu từ lựa chọn vật liệu',
    summary: 'Cân nhắc vòng đời, hiệu năng và nguồn cung trong quá trình lựa chọn vật liệu.',
    body: [
      ['Nhìn vào chi phí cả vòng đời', ['Vật liệu rẻ lúc đầu có thể tốn hơn khi tính cả bảo trì, thay thế và điện năng tiêu thụ.']],
      ['Ưu tiên nguồn cung gần', ['Vật liệu sẵn có trong khu vực giúp rút ngắn thời gian chờ và giảm vận chuyển.']],
      ['Kiểm tra hiệu năng thực tế', ['Hệ số cách nhiệt, độ bền với khí hậu nóng ẩm và yêu cầu phòng cháy cần được đối chiếu với chứng nhận của nhà cung cấp.']]
    ]
  },
  {
    id: 'kiem-soat-chat-luong', kind: 'Hoạt động', image: 'weld', date: '',
    title: 'Kiểm soát chất lượng xuyên suốt quá trình thi công',
    summary: 'Hồ sơ, kiểm tra hiện trường và nghiệm thu cần được phối hợp đồng bộ giữa các bên.',
    body: [
      ['Bắt đầu từ vật liệu đầu vào', ['Vật liệu cần được kiểm tra chứng chỉ và lấy mẫu trước khi đưa vào sử dụng.']],
      ['Nghiệm thu trước khi che khuất', ['Cốt thép, ống ngầm và lớp chống thấm phải được kiểm tra, chụp ảnh và ký biên bản trước khi đổ bê tông hoặc hoàn thiện.']],
      ['Lưu hồ sơ liên tục', ['Nhật ký công trường và biên bản cập nhật hằng ngày giúp bàn giao và bảo hành thuận lợi.']]
    ]
  },
  {
    id: 'an-toan-lao-dong', kind: 'Kiến thức', image: 'rebar', date: '',
    title: 'An toàn lao động trong giai đoạn thi công',
    summary: 'Văn hóa an toàn cần được duy trì từ công tác chuẩn bị đến vận hành công trường.',
    body: [
      ['Lập biện pháp trước khi làm', ['Công việc trên cao, đào sâu, cẩu lắp và điện tạm cần có biện pháp được duyệt trước khi bắt đầu.']],
      ['Huấn luyện và nhắc lại', ['Công nhân mới được huấn luyện trước khi vào công trường; các tổ đội họp ngắn đầu ca để nhắc rủi ro trong ngày.']],
      ['Kiểm tra và dừng khi cần', ['Bất kỳ ai thấy nguy cơ mất an toàn đều cần được phép đề nghị dừng việc để xử lý.']]
    ]
  }
];

/* ---------- TUYỂN DỤNG ----------
   BẢN NHÁP: cần bộ phận nhân sự xác nhận.
   salary, deadline, quantity: để trống sẽ hiện "Đang cập nhật"          */
const JOBS = [
  {
    id: 'Kien-truc-su', name: 'Kiến trúc sư', team: 'Thiết kế', type: 'Toàn thời gian', salary: '', deadline: '', quantity: '',
    summary: 'Tham gia phát triển phương án, hồ sơ thiết kế và phối hợp đa bộ môn.',
    duties: ['Phát triển phương án ý tưởng và thiết kế cơ sở.', 'Triển khai hồ sơ kỹ thuật và bản vẽ thi công.', 'Phối hợp với bộ môn kết cấu và cơ điện.', 'Hỗ trợ giám sát tác giả tại công trường.'],
    requirements: ['Tốt nghiệp đại học ngành Kiến trúc.', 'Sử dụng thành thạo AutoCAD, Revit hoặc SketchUp.', 'Có khả năng trình bày ý tưởng rõ ràng.', 'Ưu tiên ứng viên có kinh nghiệm công trình công nghiệp.']
  },
  {
    id: 'Ky-su-ket-cau', name: 'Kỹ sư kết cấu', team: 'Kỹ thuật', type: 'Toàn thời gian', salary: '', deadline: '', quantity: '',
    summary: 'Triển khai hồ sơ kết cấu, phối hợp thiết kế và hỗ trợ xử lý kỹ thuật.',
    duties: ['Tính toán kết cấu bê tông cốt thép và kết cấu thép.', 'Lập bản vẽ, thống kê khối lượng kết cấu.', 'Phối hợp mô hình với kiến trúc và cơ điện.', 'Giải đáp kỹ thuật trong quá trình thi công.'],
    requirements: ['Tốt nghiệp đại học ngành Xây dựng.', 'Sử dụng được ETABS, SAP2000 và AutoCAD.', 'Nắm các tiêu chuẩn thiết kế hiện hành.', 'Cẩn thận, chịu trách nhiệm với số liệu.']
  },
  {
    id: 'Ky-su-hien-truong', name: 'Kỹ sư hiện trường', team: 'Thi công', type: 'Toàn thời gian', salary: '', deadline: '', quantity: '',
    summary: 'Theo dõi công tác thi công, chất lượng, tiến độ và an toàn tại dự án.',
    duties: ['Kiểm tra chất lượng và khối lượng thi công.', 'Theo dõi tiến độ, báo cáo hằng tuần.', 'Tham gia nghiệm thu và lưu hồ sơ.', 'Giám sát tuân thủ an toàn lao động.'],
    requirements: ['Tốt nghiệp ngành Xây dựng hoặc liên quan.', 'Đọc hiểu tốt bản vẽ kỹ thuật.', 'Sẵn sàng làm việc tại công trường.', 'Ưu tiên có chứng chỉ giám sát.']
  }
];
