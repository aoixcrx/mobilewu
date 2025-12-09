// หน้าเพิ่มรายการรับ/จ่ายใหม่
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { createReceipt } from '../services/receiptService';

export default function AddReceiptScreen({ navigation }) {
  const [receiptNo, setReceiptNo] = useState('');
  const [type, setType] = useState('income'); // income หรือ expense
  const [amount, setAmount] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [itemName, setItemName] = useState('');
  const [itemQuantity, setItemQuantity] = useState('');
  const [itemPrice, setItemPrice] = useState('');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // ฟังก์ชันเพิ่มรายการ
  const handleAddItem = () => {
    if (!itemName || !itemQuantity || !itemPrice) {
      Alert.alert('ข้อผิดพลาด', 'กรุณากรอกข้อมูลรายการให้ครบถ้วน');
      return;
    }

    const newItem = {
      name: itemName,
      quantity: parseInt(itemQuantity),
      price: parseFloat(itemPrice),
      total: parseInt(itemQuantity) * parseFloat(itemPrice),
    };

    setItems([...items, newItem]);
    setItemName('');
    setItemQuantity('');
    setItemPrice('');
  };

  // ฟังก์ชันลบรายการ
  const handleRemoveItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  // ฟังก์ชันบันทึกรายการ
  const handleSave = async () => {
    // ตรวจสอบข้อมูล
    if (!receiptNo || !amount || !customerName) {
      Alert.alert('ข้อผิดพลาด', 'กรุณากรอกข้อมูลหลักให้ครบถ้วน');
      return;
    }

    try {
      setLoading(true);

      // สร้างรายการใหม่
      await createReceipt(
        receiptNo,
        type,
        parseFloat(amount),
        customerName,
        items
      );

      Alert.alert('สำเร็จ', 'บันทึกรายการเรียบร้อย', [
        {
          text: 'ตกลง',
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (error) {
      Alert.alert('เกิดข้อผิดพลาด', 'ไม่สามารถบันทึกได้');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // คำนวณรวมจำนวนเงินของรายการ
  const itemsTotal = items.reduce((sum, item) => sum + item.total, 0);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* ส่วนข้อมูลหลัก */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ข้อมูลทั่วไป</Text>

          {/* เลขที่ใบเสร็จ */}
          <Text style={styles.label}>เลขที่ใบเสร็จ</Text>
          <TextInput
            style={styles.input}
            placeholder="เช่น RCP-001"
            value={receiptNo}
            onChangeText={setReceiptNo}
          />

          {/* ประเภท */}
          <Text style={styles.label}>ประเภท</Text>
          <View style={styles.typeContainer}>
            <TouchableOpacity
              style={[
                styles.typeButton,
                type === 'income' && styles.typeButtonActive,
              ]}
              onPress={() => setType('income')}
            >
              <Text
                style={[
                  styles.typeButtonText,
                  type === 'income' && styles.typeButtonTextActive,
                ]}
              >
                รับ
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.typeButton,
                type === 'expense' && styles.typeButtonActive,
              ]}
              onPress={() => setType('expense')}
            >
              <Text
                style={[
                  styles.typeButtonText,
                  type === 'expense' && styles.typeButtonTextActive,
                ]}
              >
                จ่าย
              </Text>
            </TouchableOpacity>
          </View>

          {/* จำนวนเงิน */}
          <Text style={styles.label}>จำนวนเงิน (บาท)</Text>
          <TextInput
            style={styles.input}
            placeholder="0.00"
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
          />

          {/* ชื่อลูกค้า */}
          <Text style={styles.label}>ชื่อลูกค้า</Text>
          <TextInput
            style={styles.input}
            placeholder="เช่น สมชาย"
            value={customerName}
            onChangeText={setCustomerName}
          />
        </View>

        {/* ส่วนรายการสินค้า */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>รายการสินค้า</Text>

          {/* input สำหรับเพิ่มรายการ */}
          <Text style={styles.label}>ชื่อรายการ</Text>
          <TextInput
            style={styles.input}
            placeholder="เช่น สินค้า A"
            value={itemName}
            onChangeText={setItemName}
          />

          <View style={styles.rowInputs}>
            <View style={styles.halfInput}>
              <Text style={styles.label}>จำนวน</Text>
              <TextInput
                style={styles.input}
                placeholder="1"
                value={itemQuantity}
                onChangeText={setItemQuantity}
                keyboardType="decimal-pad"
              />
            </View>
            <View style={styles.halfInput}>
              <Text style={styles.label}>ราคา</Text>
              <TextInput
                style={styles.input}
                placeholder="0.00"
                value={itemPrice}
                onChangeText={setItemPrice}
                keyboardType="decimal-pad"
              />
            </View>
          </View>

          <TouchableOpacity
            style={styles.addItemButton}
            onPress={handleAddItem}
          >
            <Text style={styles.addItemButtonText}>+ เพิ่มรายการ</Text>
          </TouchableOpacity>

          {/* แสดงรายการที่เพิ่ม */}
          {items.length > 0 && (
            <View style={styles.itemsList}>
              <Text style={styles.itemsListTitle}>รายการที่เพิ่ม</Text>
              {items.map((item, index) => (
                <View key={index} style={styles.itemRow}>
                  <View style={styles.itemInfo}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemDetail}>
                      {item.quantity} × ฿{item.price.toFixed(2)} = ฿{item.total.toFixed(2)}
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => handleRemoveItem(index)}
                    style={styles.removeItemButton}
                  >
                    <Text style={styles.removeItemButtonText}>ลบ</Text>
                  </TouchableOpacity>
                </View>
              ))}
              <View style={styles.itemsTotalRow}>
                <Text style={styles.itemsTotalLabel}>รวม:</Text>
                <Text style={styles.itemsTotal}>
                  ฿{itemsTotal.toFixed(2)}
                </Text>
              </View>
            </View>
          )}
        </View>

        {/* ปุ่มบันทึก */}
        <TouchableOpacity
          style={[styles.saveButton, loading && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.saveButtonText}>บันทึกรายการ</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 15,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 10,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    fontSize: 14,
  },
  typeContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 10,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 6,
    alignItems: 'center',
  },
  typeButtonActive: {
    borderColor: '#2196F3',
    backgroundColor: '#E3F2FD',
  },
  typeButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  typeButtonTextActive: {
    color: '#2196F3',
    fontWeight: 'bold',
  },
  rowInputs: {
    flexDirection: 'row',
    gap: 10,
  },
  halfInput: {
    flex: 1,
  },
  addItemButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  addItemButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  itemsList: {
    marginTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 12,
  },
  itemsListTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  itemDetail: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  removeItemButton: {
    backgroundColor: '#F44336',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 4,
  },
  removeItemButtonText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  itemsTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 2,
    borderTopColor: '#ddd',
  },
  itemsTotalLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  itemsTotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  saveButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 20,
  },
  saveButtonDisabled: {
    opacity: 0.5,
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});