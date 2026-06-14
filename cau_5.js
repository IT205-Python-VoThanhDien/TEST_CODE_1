// Nhận định là sai
// giá trị mặc định 'pending' chỉ được kích hoạt khi tham số truyền vào là undefined hoặc không truyền tham số khi gọi hàm
// khi truyền null thì null vẫn là một giá trị hợp lệ, do đó biến status sẽ nhận giá trị là null

function createOrderMessage(user, status = 'pending', ...items) {
  if (items.length > 0) {
    return `Khách hàng ${user} có đơn hàng ${status} gồm các món: ${items.join(', ')}`;
  } else {
    return `Khách hàng ${user} có đơn hàng ${status} nhưng giỏ hàng trống.`;
  }
}