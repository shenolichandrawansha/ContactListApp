import React, { useState } from "react";
import {
  View,
  Text,
  SectionList,
  TextInput,
  StyleSheet,
} from "react-native";

const contacts = [
  { id: "1", name: "Amal Perera", phone: "0771234567", email: "amal@gmail.com" },
  { id: "2", name: "Nimal Silva", phone: "0712345678", email: "nimal@gmail.com" },
  { id: "3", name: "Kasun Fernando", phone: "0763456789", email: "kasun@gmail.com" },
  { id: "4", name: "Ayesha Perera", phone: "0754567890", email: "ayesha@gmail.com" },
  { id: "5", name: "Dinuka Jayasinghe", phone: "0785678901", email: "dinuka@gmail.com" },
  { id: "6", name: "Malith Gunawardena", phone: "0726789012", email: "malith@gmail.com" },
  { id: "7", name: "Sachini Silva", phone: "0747890123", email: "sachini@gmail.com" },
  { id: "8", name: "Tharindu Perera", phone: "0708901234", email: "tharindu@gmail.com" },
  { id: "9", name: "Hiruni Fernando", phone: "0779012345", email: "hiruni@gmail.com" },
  { id: "10", name: "Ravindu Dias", phone: "0710123456", email: "ravindu@gmail.com" },
];

// Groups a flat contact array into SectionList format, grouped by first letter
function groupByFirstLetter(list) {
  const sorted = [...list].sort((a, b) => a.name.localeCompare(b.name));
  const groups = {};

  sorted.forEach((contact) => {
    const letter = contact.name.charAt(0).toUpperCase();
    if (!groups[letter]) {
      groups[letter] = [];
    }
    groups[letter].push(contact);
  });

  return Object.keys(groups)
    .sort()
    .map((letter) => ({ title: letter, data: groups[letter] }));
}

export default function App() {
  const [search, setSearch] = useState("");

  // Challenge 2: search by name OR phone number
  const filteredContacts = contacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(search.toLowerCase()) ||
      contact.phone.includes(search)
  );

  // Challenge 4: group the (already filtered) contacts alphabetically
  const sections = groupByFirstLetter(filteredContacts);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact Directory</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Search by name or phone..."
        value={search}
        onChangeText={setSearch}
      />

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionHeader}>{section.title}</Text>
        )}
        renderItem={({ item }) => (
          <View style={styles.contactCard}>
            {/* Challenge 3: first letter avatar instead of emoji */}
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
            </View>
            <View>
              <Text style={styles.contactName}>{item.name}</Text>
              <Text style={styles.contactPhone}>{item.phone}</Text>
              {/* Challenge 1: display email */}
              <Text style={styles.contactEmail}>{item.email}</Text>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No contacts found</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  searchInput: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 20,
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: "bold",
    backgroundColor: "#f4f4f4",
    paddingVertical: 8,
  },
  contactCard: {
    backgroundColor: "white",
    padding: 16,
    marginBottom: 12,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: "#eeeeee",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#555",
  },
  contactName: {
    fontSize: 18,
    fontWeight: "bold",
  },
  contactPhone: {
    fontSize: 15,
    marginTop: 3,
    color: "#555",
  },
  contactEmail: {
    fontSize: 13,
    marginTop: 2,
    color: "#888",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
    color: "#777",
  },
});