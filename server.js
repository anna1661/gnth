const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();

app.use(express.json()); // Để server hiểu dữ liệu JSON từ web gửi lên
app.use(express.static(__dirname));

const DATA_FILE = path.join(__dirname, 'data.json');

// --- API LẤY DỮ LIỆU ---
app.get('/api/data', (req, res) => {
    if (!fs.existsSync(DATA_FILE)) {
        return res.json([]); // Nếu chưa có file thì trả về danh sách rỗng
    }
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    res.json(JSON.parse(data));
});

// --- API LƯU DỮ LIỆU ---
app.post('/api/data', (req, res) => {
    const newData = req.body;
    fs.writeFileSync(DATA_FILE, JSON.stringify(newData, null, 2));
    res.json({ message: "Đã lưu thành công!" });
});

// Trang chủ
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server chạy tại port ${port}`));