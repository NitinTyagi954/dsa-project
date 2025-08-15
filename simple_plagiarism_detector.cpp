#include <bits/stdc++.h>
using namespace std;

// Remove punctuation, convert to lowercase, normalize spaces
string normalizeText(string text) {
    string res;
    for (char c : text) {
        if (isalpha(c) || isspace(c))
            res += tolower(c);
    }
    // Remove extra spaces
    stringstream ss(res);
    string word, finalText;
    while (ss >> word) finalText += word + " ";
    return finalText;
}

// Split text into words
vector<string> splitWords(string text) {
    vector<string> words;
    stringstream ss(text);
    string word;
    while (ss >> word) words.push_back(word);
    return words;
}

// Create overlapping chunks of size W
vector<string> getChunks(vector<string> &words, int W) {
    vector<string> chunks;
    for (int i = 0; i + W <= words.size(); i++) {
        string chunk;
        for (int j = 0; j < W; j++) chunk += words[i + j] + " ";
        chunks.push_back(chunk);
    }
    return chunks;
}

// Simple hash: polynomial rolling hash
const long long P = 31;
const long long MOD = 1e9 + 9;
long long getHash(string s) {
    long long h = 0, p_pow = 1;
    for (char c : s) {
        h = (h + (c - 'a' + 1) * p_pow) % MOD;
        p_pow = (p_pow * P) % MOD;
    }
    return h;
}

// Confirm match by direct string comparison
bool isMatch(string a, string b) {
    return a == b;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    cout << "=== Simple Plagiarism Detector ===" << endl;
    cout << "Using Polynomial Rolling Hash" << endl;
    cout << "================================" << endl;

    // Input file names
    string file1, file2;
    cout << "Enter first file name: ";
    cin >> file1;
    cout << "Enter second file name: ";
    cin >> file2;

    // Read file 1
    ifstream f1(file1);
    if (!f1.is_open()) {
        cout << "Error: Could not open file " << file1 << endl;
        return 1;
    }
    string text1((istreambuf_iterator<char>(f1)), istreambuf_iterator<char>());
    f1.close();

    // Read file 2
    ifstream f2(file2);
    if (!f2.is_open()) {
        cout << "Error: Could not open file " << file2 << endl;
        return 1;
    }
    string text2((istreambuf_iterator<char>(f2)), istreambuf_iterator<char>());
    f2.close();

    // Normalize text
    text1 = normalizeText(text1);
    text2 = normalizeText(text2);

    // Split into words
    vector<string> words1 = splitWords(text1);
    vector<string> words2 = splitWords(text2);

    // Check if files have enough words
    if (words1.empty() || words2.empty()) {
        cout << "Error: One or both files are empty after processing" << endl;
        return 1;
    }

    // Chunk size
    int W;
    cout << "Enter chunk size (e.g., 5): ";
    cin >> W;

    // Validate chunk size
    if (W > words1.size() || W > words2.size()) {
        cout << "Warning: Chunk size too large. Using minimum possible size." << endl;
        W = min(words1.size(), words2.size());
    }

    // Get chunks
    vector<string> chunks1 = getChunks(words1, W);
    vector<string> chunks2 = getChunks(words2, W);

    if (chunks1.empty() || chunks2.empty()) {
        cout << "Error: Cannot create chunks with given size" << endl;
        return 1;
    }

    cout << "\nAnalyzing files..." << endl;
    cout << "File 1: " << file1 << " (" << words1.size() << " words)" << endl;
    cout << "File 2: " << file2 << " (" << words2.size() << " words)" << endl;
    cout << "Chunk size: " << W << " words" << endl;
    cout << "Chunks in file 1: " << chunks1.size() << endl;
    cout << "Chunks in file 2: " << chunks2.size() << endl;
    cout << endl;

    // Store hashes of file1 chunks
    unordered_set<long long> hashSet;
    for (auto &c : chunks1) hashSet.insert(getHash(c));

    // Count matches
    int matches = 0;
    for (auto &c : chunks2) {
        long long h = getHash(c);
        if (hashSet.count(h)) {
            // Double check with string comparison
            for (auto &c1 : chunks1) {
                if (isMatch(c, c1)) {
                    matches++;
                    break;
                }
            }
        }
    }

    // Calculate percentage
    double plagiarism = 0;
    if (!chunks2.empty()) plagiarism = (matches * 100.0) / chunks2.size();

    cout << "Results:" << endl;
    cout << "========" << endl;
    cout << fixed << setprecision(2);
    cout << "Plagiarism Percentage: " << plagiarism << "%" << endl;

    // Status message
    if (plagiarism == 0) {
        cout << "Status: No plagiarism detected" << endl;
    } else if (plagiarism < 10) {
        cout << "Status: Low similarity" << endl;
    } else if (plagiarism < 30) {
        cout << "Status: Moderate similarity" << endl;
    } else if (plagiarism < 60) {
        cout << "Status: High similarity" << endl;
    } else {
        cout << "Status: Potential plagiarism detected" << endl;
    }

    return 0;
}
