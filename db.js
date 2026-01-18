const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root', 
  password: '',      // ของ XAMPP ปกติตรงนี้ปล่อยว่างได้เลย
  database: 'aucc_conference' 
});

connection.connect(error => {
  if (error) throw error;
  console.log("✅ เชื่อมต่อฐานข้อมูลสำเร็จแล้ว! (Database Connected)");
});

module.exports = connection;