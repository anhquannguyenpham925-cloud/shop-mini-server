USE shopmini;

INSERT INTO categories (name) VALUES
  ('Thời trang'),
  ('Điện tử'),
  ('Gia dụng'),
  ('Phụ kiện');

INSERT INTO products (name, price, image_url, description, stock, category_id) VALUES
  ('Áo thun basic', 150000, 'https://placehold.co/400x300?text=Ao+thun', 'Áo thun cotton 100%, form regular, thấm hút mồ hôi tốt.', 12, 1),
  ('Quần jean slim', 420000, 'https://placehold.co/400x300?text=Quan+jean', 'Quần jean co giãn nhẹ, ống đứng ôm vừa.', 5, 1),
  ('Tai nghe Bluetooth', 690000, 'https://placehold.co/400x300?text=Tai+nghe', 'Tai nghe không dây, pin 20 giờ, Bluetooth 5.3.', 0, 2),
  ('Bình giữ nhiệt 500ml', 185000, 'https://placehold.co/400x300?text=Binh+giu+nhiet', 'Bình giữ nhiệt inox dung tích 500ml.', 20, 3),
  ('Balo laptop 15 inch', 550000, 'https://placehold.co/400x300?text=Balo+laptop', 'Balo chống nước, ngăn đựng laptop 15 inch.', 8, 4),
  ('Chuột không dây', 245000, 'https://placehold.co/400x300?text=Chuot', 'Chuột không dây tiện dụng, kết nối USB.', 15, 2),
  ('Áo sơ mi Oxford', 350000, 'https://placehold.co/400x300?text=Ao+so+mi', 'Áo sơ mi Oxford tay dài, chất liệu cotton.', 10, 1),
  ('Đèn bàn LED', 320000, 'https://placehold.co/400x300?text=Den+ban', 'Đèn bàn LED có thể điều chỉnh độ sáng.', 7, 3),
  ('Bàn phím cơ', 890000, 'https://placehold.co/400x300?text=Ban+phim', 'Bàn phím cơ có dây, layout gọn nhẹ.', 6, 2),
  ('Túi đeo chéo', 275000, 'https://placehold.co/400x300?text=Tui+deo+cheo', 'Túi đeo chéo nhỏ gọn dùng hằng ngày.', 11, 4),
  ('Nồi chiên không dầu', 1290000, 'https://placehold.co/400x300?text=Noi+chien', 'Nồi chiên không dầu dung tích 5 lít.', 4, 3),
  ('Ví da nam', 280000, 'https://placehold.co/400x300?text=Vi+da', 'Ví da bò thật, nhiều ngăn đựng thẻ.', 9, 4);
