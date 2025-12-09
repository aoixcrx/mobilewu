// หน้าแสดงรายการรับ/จ่ายทั้งหมด
import React, { useState, useCallback, useFocusEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { getAllReceipts, deleteReceipt, updateReceiptStatus } from '../services/receiptService';
import ReceiptItem from '../components/ReceiptItem';

export default function HomeScreen({ navigation }) {
  const [receipts, setReceipts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ฟังก์ชันโหลดข้อมูลรายการรับ/จ่าย
  const loadReceipts = async () => {
    try {
      setLoading(true);
      const data = await getAllReceipts();
      setReceipts(data);
    } catch (error) {
      Alert.alert('เกิดข้อผิดพลาด', 'ไม่สามารถโหลดข้อมูลได้');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // โหลดข้อมูลเมื่อกลับมาที่หน้านี้
  useFocusEffect(
    useCallback(() => {
      loadReceipts();
    }, [])
  );

  // ฟังก์ชันลบรายการ
  const handleDelete = (receiptId) => {
    Alert.alert(
      'ยืนยันการลบ',
      'คุณแน่ใจหรือว่าต้องการลบรายการนี้?',
      [
        { text: 'ยกเลิก', onPress: () => {}, style: 'cancel' },
        {
          text: 'ลบ',
          onPress: async () => {
            try {
              await deleteReceipt(receiptId);
              loadReceipts();
            } catch (error) {
              Alert.alert('เกิดข้อผิดพลาด', 'ไม่สามารถลบได้');
            }
          },
          style: 'destructive',
        },
      ]
    );
  };

  // ฟังก์ชันเปลี่ยนสถานะ
  const handleStatusChange = async (receiptId, newStatus) => {
    try {
      await updateReceiptStatus(receiptId, newStatus);
      loadReceipts();
    } catch (error) {
      Alert.alert('เกิดข้อผิดพลาด', 'ไม่สามารถอัปเดตสถานะได้');
    }
  };

  // ฟังก์ชันแสดงรายละเอียด
  const handlePress = (receipt) => {
    Alert.alert(
      'รายละเอียด',
      `เลขที่: ${receipt.receipt_no}\nลูกค้า: ${receipt.customer_name}\nจำนวน: ฿${receipt.amount.toFixed(2)}\nประเภท: ${receipt.type}`
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>รายรับ/จ่าย</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddReceipt')}
        >
          <Text style={styles.addButtonText}>+ เพิ่ม</Text>
        </TouchableOpacity>
      </View>

      {/* Loading Indicator */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2196F3" />
        </View>
      ) : (
        <>
          {/* Receipt List */}
          {receipts.length > 0 ? (
            <FlatList
              data={receipts}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <ReceiptItem
                  receipt={item}
                  onPress={() => handlePress(item)}
                  onDelete={() => handleDelete(item.id)}
                  onStatusChange={(status) => handleStatusChange(item.id, status)}
                />
              )}
            />
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>ไม่มีรายการใดๆ</Text>
              <Text style={styles.emptySubText}>
                กดปุ่ม + เพิ่มเพื่อสร้างรายการใหม่
              </Text>
            </View>
          )}

          {/* Summary */}
          {receipts.length > 0 && (
            <View style={styles.summary}>
              <Text style={styles.summaryText}>
                รวม {receipts.length} รายการ
              </Text>
            </View>
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#2196F3',
    paddingHorizontal: 15,
    paddingVertical: 15,
    paddingTop: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  addButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 6,
  },
  addButtonText: {
    color: '#2196F3',
    fontWeight: 'bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#999',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  emptySubText: {
    fontSize: 14,
    color: '#bbb',
  },
  summary: {
    backgroundColor: '#fff',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  summaryText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});