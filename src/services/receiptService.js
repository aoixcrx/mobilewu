// บริการจัดการรายรับ/จ่าย
import { executeQuery, executeModify } from '../db/database';

/**
 * สร้างรายการรับ/จ่ายใหม่
 * @param {string} receiptNo - เลขที่ใบเสร็จ
 * @param {string} type - ประเภท (income/expense)
 * @param {number} amount - จำนวนเงิน
 * @param {string} customerName - ชื่อลูกค้า
 * @param {array} items - รายการสินค้า (array of objects)
 * @returns {Promise<string>} - ID ของรายการใหม่
 */
export async function createReceipt(receiptNo, type, amount, customerName, items = []) {
  try {
    const id = `receipt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const timestamp = Date.now();
    const itemsJson = JSON.stringify(items);
    
    const sql = `
      INSERT INTO receipts (id, receipt_no, type, amount, customer_name, items, status, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    await executeModify(sql, [
      id,
      receiptNo,
      type,
      amount,
      customerName,
      itemsJson,
      'active', // สถานะเริ่มต้น
      timestamp,
      timestamp
    ]);
    
    console.log(`✓ Receipt created with ID: ${id}`);
    return id;
  } catch (error) {
    console.error('✗ Error creating receipt:', error);
    throw error;
  }
}

/**
 * ดึงรายการรับ/จ่ายทั้งหมด
 * @returns {Promise<array>} - Array ของทุกรายการ
 */
export async function getAllReceipts() {
  try {
    const sql = 'SELECT * FROM receipts ORDER BY created_at DESC';
    const results = await executeQuery(sql);
    
    // แปลง JSON string ของ items เป็น object
    const receipts = results.map(receipt => ({
      ...receipt,
      items: JSON.parse(receipt.items || '[]')
    }));
    
    console.log(`✓ Retrieved ${receipts.length} receipts`);
    return receipts;
  } catch (error) {
    console.error('✗ Error getting receipts:', error);
    throw error;
  }
}

/**
 * ดึงรายการรับ/จ่ายตามประเภท
 * @param {string} type - ประเภท (income/expense)
 * @returns {Promise<array>} - Array ของรายการตามประเภท
 */
export async function getReceiptsByType(type) {
  try {
    const sql = 'SELECT * FROM receipts WHERE type = ? ORDER BY created_at DESC';
    const results = await executeQuery(sql, [type]);
    
    const receipts = results.map(receipt => ({
      ...receipt,
      items: JSON.parse(receipt.items || '[]')
    }));
    
    return receipts;
  } catch (error) {
    console.error('✗ Error getting receipts by type:', error);
    throw error;
  }
}

/**
 * อัปเดตสถานะใบเสร็จ
 * @param {string} receiptId - ID ของรายการ
 * @param {string} status - สถานะใหม่
 * @returns {Promise<void>}
 */
export async function updateReceiptStatus(receiptId, status) {
  try {
    const sql = 'UPDATE receipts SET status = ?, updated_at = ? WHERE id = ?';
    const timestamp = Date.now();
    
    await executeModify(sql, [status, timestamp, receiptId]);
    console.log(`✓ Receipt ${receiptId} status updated to: ${status}`);
  } catch (error) {
    console.error('✗ Error updating receipt status:', error);
    throw error;
  }
}

/**
 * ลบรายการรับ/จ่าย
 * @param {string} receiptId - ID ของรายการ
 * @returns {Promise<void>}
 */
export async function deleteReceipt(receiptId) {
  try {
    const sql = 'DELETE FROM receipts WHERE id = ?';
    await executeModify(sql, [receiptId]);
    console.log(`✓ Receipt ${receiptId} deleted`);
  } catch (error) {
    console.error('✗ Error deleting receipt:', error);
    throw error;
  }
}