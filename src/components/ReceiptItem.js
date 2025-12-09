// คอมโพเนนต์แสดงรายการรับ/จ่ายเดี่ยว
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function ReceiptItem({ receipt, onPress, onDelete, onStatusChange }) {
  // จัดรูปแบบวันที่
  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('th-TH', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // กำหนดสี สำหรับประเภท
  const typeColor = receipt.type === 'income' ? '#4CAF50' : '#F44336';
  const typeLabel = receipt.type === 'income' ? '+ รับ' : '- จ่าย';

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.content}>
        {/* แสดงประเภทและจำนวนเงิน */}
        <View style={styles.header}>
          <View style={[styles.typeBadge, { backgroundColor: typeColor }]}>
            <Text style={styles.typeLabel}>{typeLabel}</Text>
          </View>
          <Text style={styles.amount}>฿ {receipt.amount.toFixed(2)}</Text>
        </View>

        {/* แสดงหมายเลขใบเสร็จ */}
        <Text style={styles.receiptNo}>เลขที่: {receipt.receipt_no}</Text>

        {/* แสดงชื่อลูกค้า */}
        <Text style={styles.customerName}>ลูกค้า: {receipt.customer_name}</Text>

        {/* แสดงสถานะและวันที่ */}
        <View style={styles.footer}>
          <View style={[styles.statusBadge, { 
            backgroundColor: receipt.status === 'active' ? '#2196F3' : '#999' 
          }]}>
            <Text style={styles.statusText}>{receipt.status}</Text>
          </View>
          <Text style={styles.date}>{formatDate(receipt.created_at)}</Text>
        </View>

        {/* แสดงจำนวนรายการ */}
        {receipt.items && receipt.items.length > 0 && (
          <Text style={styles.itemsCount}>
            ({receipt.items.length} รายการ)
          </Text>
        )}
      </View>

      {/* ปุ่มดำเนินการ */}
      <View style={styles.actions}>
        <TouchableOpacity 
          style={[styles.actionBtn, styles.deleteBtn]} 
          onPress={onDelete}
        >
          <Text style={styles.actionBtnText}>ลบ</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.actionBtn, styles.statusBtn]} 
          onPress={() => {
            const newStatus = receipt.status === 'active' ? 'inactive' : 'active';
            onStatusChange(newStatus);
          }}
        >
          <Text style={styles.actionBtnText}>
            {receipt.status === 'active' ? 'ปิด' : 'เปิด'}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 8,
    marginVertical: 8,
    marginHorizontal: 10,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  typeLabel: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  receiptNo: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  customerName: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
    marginBottom: 6,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 3,
  },
  statusText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  date: {
    fontSize: 10,
    color: '#999',
  },
  itemsCount: {
    fontSize: 11,
    color: '#999',
    marginTop: 4,
  },
  actions: {
    justifyContent: 'center',
    gap: 8,
  },
  actionBtn: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteBtn: {
    backgroundColor: '#F44336',
  },
  statusBtn: {
    backgroundColor: '#2196F3',
  },
  actionBtnText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
});