# Simple Plagiarism Detector

A clean, single-file C++ implementation of a plagiarism detection system using basic Data Structures and Algorithms. This project compares two text documents and calculates the percentage of matching content using polynomial rolling hash.

## 🎯 **Project Summary**
Simple plagiarism detector that demonstrates fundamental DSA concepts in a single, easy-to-understand file.

## 📁 **Simplified Project Structure**

```
DSA project/
├── 📄 simple_plagiarism_detector.cpp  # Main program (single file)
├── 📄 simple_detector.exe             # Compiled executable
├── 📄 sample1.txt                     # Test file 1
├── 📄 sample2.txt                     # Test file 2 (similar content)
├── 📄 sample3.txt                     # Test file 3 (different content)
└── 📄 README.md                       # This documentation
```

## 🔧 **Core Functions**

### **1. Text Normalization**
```cpp
string normalizeText(string text)
```
- Removes punctuation and converts to lowercase
- Normalizes whitespace
- Uses simple character-by-character processing

### **2. Word Splitting**
```cpp
vector<string> splitWords(string text)
```
- Splits text into individual words
- Uses stringstream for simple word extraction

### **3. Chunk Creation**
```cpp
vector<string> getChunks(vector<string> &words, int W)
```
- Creates overlapping chunks of specified size
- Uses sliding window approach

### **4. Hash Function**
```cpp
long long getHash(string s)
```
- Polynomial rolling hash (P=31, MOD=1e9+9)
- Efficient hash calculation for string comparison

### **5. String Matching**
```cpp
bool isMatch(string a, string b)
```
- Direct string comparison
- Confirms hash matches

## 🔄 **Algorithm Flow**

```
1. File Reading
   ↓
2. Text Normalization (remove punctuation, lowercase)
   ↓
3. Word Splitting (split into individual words)
   ↓
4. Chunk Creation (create overlapping word chunks)
   ↓
5. Hash Calculation (polynomial rolling hash)
   ↓
6. Hash Comparison (find matching hash values)
   ↓
7. String Verification (confirm matches)
   ↓
8. Percentage Calculation (matching chunks / total chunks × 100)
```

## 🚀 **How to Use**

### **Compilation:**
```bash
g++ -std=c++11 simple_plagiarism_detector.cpp -o simple_detector
```

### **Running:**
```bash
./simple_detector
```

### **Interactive Input:**
```
Enter first file name: sample1.txt
Enter second file name: sample2.txt
Enter chunk size (e.g., 5): 3
```

## 📊 **Sample Output**

```
=== Simple Plagiarism Detector ===
Using Polynomial Rolling Hash
================================

Enter first file name: sample1.txt
Enter second file name: sample2.txt
Enter chunk size (e.g., 5): 2

Analyzing files...
File 1: sample1.txt (8 words)
File 2: sample2.txt (6 words)
Chunk size: 2 words
Chunks in file 1: 7
Chunks in file 2: 5

Results:
========
Plagiarism Percentage: 80.00%
Status: Potential plagiarism detected
```

## 📈 **Performance**

| Operation | Time Complexity | Space Complexity |
|-----------|----------------|------------------|
| Text Normalization | O(n) | O(n) |
| Word Splitting | O(n) | O(n) |
| Chunk Creation | O(n) | O(n) |
| Hash Calculation | O(n) | O(1) |
| Hash Comparison | O(n) | O(n) |
| **Overall** | **O(n)** | **O(n)** |

## 🎓 **Learning Benefits**

### **DSA Concepts Demonstrated:**
- ✅ **String Manipulation** - Text processing
- ✅ **Hash Functions** - Polynomial rolling hash
- ✅ **Hash Tables** - unordered_set for O(1) lookup
- ✅ **Vectors** - Dynamic arrays for storage
- ✅ **File I/O** - Reading text files
- ✅ **Basic Algorithms** - Sliding window, hash comparison

### **Programming Skills:**
- ✅ **Single File Design** - Easy to understand
- ✅ **Error Handling** - File validation
- ✅ **User Input** - Interactive program
- ✅ **Clean Code** - Well-commented functions
- ✅ **Student Style** - `#include <bits/stdc++.h>` and `using namespace std`

## 🎯 **Project Strengths**

✅ **Single File** - Everything in one place  
✅ **Beginner-Friendly** - Uses basic DSA concepts  
✅ **Efficient** - O(n) time complexity  
✅ **Student-Style Code** - `#include <bits/stdc++.h>` and `using namespace std`  
✅ **Interactive** - User-friendly input/output  
✅ **Well-Documented** - Clear comments and structure  

## 🚀 **Future Enhancements**

- **Command Line Arguments** - Direct file input
- **Batch Processing** - Multiple file comparison
- **GUI Interface** - Graphical user interface
- **Detailed Reports** - Matching sections highlighted
- **Advanced Hash Functions** - Better collision handling

This simplified version is perfect for learning DSA concepts while building a practical plagiarism detection tool! 🎉
