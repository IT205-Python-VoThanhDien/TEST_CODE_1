// Nhận định là saiiiii
// Vì hàm map duyệt qua mảng và trả về một mảng mới có độ dài bằng mảng ban đầu
// Nếu dùng if để lọc thì những user khồng thỏa mãn điều kiện sẽ biến mất và những vị trí đó trong mảng sẽ là undefined

const users = [
{ id: 1, role: 'admin', active: true },
{ id: 2, role: 'user', active: false },
{ id: 3, role: 'admin', active: true }

];

const adminIds = users.filter(user => user.role === 'admin' && user.active === true) 
.map(user => user.id); 