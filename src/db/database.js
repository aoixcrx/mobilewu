// ฐานข้อมูลสำหรับจัดการการเชื่อมต่อและคำสั่ง SQL
import * as SQLite from 'expo-sqlite';

// เปิดฐานข้อมูล appdata.db
const DATABASE_NAME = 'appdata.db';
let db = null;

/**
 * เปิดฐานข้อมูลและคืนค่าออบเจกต์ฐานข้อมูล
 */
export async function openDatabase() {
  if (!db) {
    db = await SQLite.openDatabaseAsync(DATABASE_NAME);
  }
  return db;
}

/**
 * สร้างตารางถ้ายังไม่มีอยู่
 * ตารางรายรับ/จ่ายมีคอลัมน์: id, receipt_no, type, amount, customer_name, items, status, created_at, updated_at
 */
export async function initDb() {
  try {
    const database = await openDatabase();
    
    await database.execAsync(`
      CREATE TABLE IF NOT EXISTS receipts (
        id TEXT PRIMARY KEY,
        receipt_no TEXT UNIQUE,
        type TEXT,
        amount REAL,
        customer_name TEXT,
        items TEXT,
        status TEXT,
        created_at INTEGER,
        updated_at INTEGER
      );
    `);
    
    console.log('✓ Database initialized successfully');
  } catch (error) {
    console.error('✗ Error initializing database:', error);
  }
}

/**
 * ฟังก์ชันทั่วไปสำหรับ execute query
 * @param {string} sql - SQL query
 * @param {array} params - Parameters for the query
 * @returns {Promise<any>} - Result from query
 */
export async function executeQuery(sql, params = []) {
  try {
    const database = await openDatabase();
    const result = await database.getAllAsync(sql, params);
    return result;
  } catch (error) {
    console.error('✗ Query error:', error);
    throw error;
  }
}

/**
 * ฟังก์ชันสำหรับ execute query ที่ไม่คืนค่า (insert, update, delete)
 * @param {string} sql - SQL query
 * @param {array} params - Parameters for the query
 */
export async function executeModify(sql, params = []) {
  try {
    const database = await openDatabase();
    await database.runAsync(sql, params);
    console.log('✓ Query executed successfully');
  } catch (error) {
    console.error('✗ Query error:', error);
    throw error;
  }
}