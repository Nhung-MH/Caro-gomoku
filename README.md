# Cờ Caro (Gomoku)

Trò chơi cờ Caro (Gomoku) được xây dựng với JavaScript, HTML và CSS, chạy trên web server.

## Luật chơi

- Bàn cờ có kích thước 20x20 ô.
- Hai người chơi (X và O) lần lượt đánh vào các ô trống trên bàn cờ.
- Người thắng là người đầu tiên tạo được 5 quân liên tiếp theo chiều ngang, dọc hoặc chéo.
- Không áp dụng luật cấm 3-3, 4x4.
- Không được đánh vào ô đã có quân.

## Cách chơi

1. Cài đặt các gói phụ thuộc bằng lệnh: `npm install`
2. Khởi động máy chủ bằng lệnh: `npm start`
3. Mở trình duyệt web và truy cập địa chỉ: `http://localhost:3000`
4. Người chơi X được đi trước.
5. Nhấp vào ô trống trên bàn cờ để đặt quân.
6. Khi trò chơi kết thúc (thắng hoặc hòa), hộp thông báo sẽ hiển thị kết quả.
7. Nhấn nút "Chơi lại" để bắt đầu ván mới.

## Công nghệ sử dụng

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js

## Tính năng

- Hiển thị người chơi hiện tại
- Kiểm tra người thắng (5 quân liên tiếp)
- Kiểm tra trận hòa
- Thông báo popup khi trò chơi kết thúc
- Nút chơi lại để bắt đầu ván mới
