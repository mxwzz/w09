const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./db'); // เรียกใช้ไฟล์ db.js ที่เราเพิ่งสร้าง

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// 1. GET: ดูข้อมูลทั้งหมด
app.get('/api/topics', (req, res) => {
    db.query('SELECT * FROM conference_topics', (err, results) => {
        if (err) res.status(500).send(err);
        else res.status(200).json(results);
    });
});

// 2. GET By ID: ดูข้อมูลตามรหัส
app.get('/api/topics/:id', (req, res) => {
    const id = req.params.id;
    db.query('SELECT * FROM conference_topics WHERE topic_id = ?', [id], (err, results) => {
        if (err) res.status(500).send(err);
        else if (results.length === 0) res.status(404).json({ message: 'ไม่พบข้อมูล' });
        else res.status(200).json(results[0]);
    });
});

// 3. POST: เพิ่มข้อมูลใหม่
app.post('/api/topics', (req, res) => {
    const { topic_code, topic_name_th, topic_name_en, description } = req.body;
    const sql = 'INSERT INTO conference_topics (topic_code, topic_name_th, topic_name_en, description) VALUES (?, ?, ?, ?)';
    
    db.query(sql, [topic_code, topic_name_th, topic_name_en, description], (err, result) => {
        if (err) res.status(500).send(err);
        else res.status(201).json({ 
            message: 'เพิ่มข้อมูลสำเร็จ', 
            id: result.insertId 
        });
    });
});

// 4. PUT: แก้ไขข้อมูล
app.put('/api/topics/:id', (req, res) => {
    const id = req.params.id;
    const { topic_code, topic_name_th, topic_name_en, description } = req.body;
    const sql = 'UPDATE conference_topics SET topic_code=?, topic_name_th=?, topic_name_en=?, description=? WHERE topic_id=?';
    
    db.query(sql, [topic_code, topic_name_th, topic_name_en, description, id], (err, result) => {
        if (err) res.status(500).send(err);
        else res.status(200).json({ message: 'แก้ไขข้อมูลสำเร็จ' });
    });
});

// 5. DELETE: ลบข้อมูล
app.delete('/api/topics/:id', (req, res) => {
    const id = req.params.id;
    db.query('DELETE FROM conference_topics WHERE topic_id = ?', [id], (err, result) => {
        if (err) res.status(500).send(err);
        else res.status(200).json({ message: 'ลบข้อมูลสำเร็จ' });
    });
});

// เริ่มรัน Server
app.listen(PORT, () => {
    console.log(`🚀 Server กำลังทำงานที่ http://localhost:${PORT}`);
});