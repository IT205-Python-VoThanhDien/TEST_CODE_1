// Đoạn code này sẽ in ra lần lượt các số 0, 1, 2 là sai
// var có phạm vi function scope và global scope, không có phạm vi block scope do đó chỉ có 1 biến i tồn tại và bị ghi đè liên tục
// Hàm setTimeout mang tính bất đồng bộ (asynchronous). Nó sẽ đưa console.log(i) vào hàng đợi và chỉ bắt đầu thực thi sau khi vòng lặp for đã chạy xong toàn bộ
// Khi vòng lặp kết thúc, giá trị của biến i đã tăng lên 3. Lúc này, 
// 3 hàm trong hàng đợi mới bắt đầu chạy và tất cả đều trỏ tới i 
// Kết quả là in ra số 3 ba lần.

// Sửa lại: 

for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}