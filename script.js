// Global variables to store file contents
let file1Content = '';
let file2Content = '';

// File reading function
function readFile(fileNum) {
    const fileInput = document.getElementById(`file${fileNum}`);
    const fileInfo = document.getElementById(`file${fileNum}-info`);
    const file = fileInput.files[0];
    
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            if (fileNum === 1) {
                file1Content = e.target.result;
            } else {
                file2Content = e.target.result;
            }
            fileInfo.textContent = `${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
            checkFilesReady();
        };
        reader.readAsText(file);
    } else {
        if (fileNum === 1) {
            file1Content = '';
        } else {
            file2Content = '';
        }
        fileInfo.textContent = 'No file selected';
        checkFilesReady();
    }
}

// Check if both files are ready for analysis
function checkFilesReady() {
    const analyzeBtn = document.getElementById('analyzeBtn');
    if (file1Content && file2Content) {
        analyzeBtn.disabled = false;
    } else {
        analyzeBtn.disabled = true;
    }
}

// Text normalization function (same as C++ version)
function normalizeText(text) {
    let res = '';
    for (let c of text) {
        if (/[a-zA-Z\s]/.test(c)) {
            res += c.toLowerCase();
        }
    }
    // Remove extra spaces
    return res.split(/\s+/).filter(word => word.length > 0).join(' ');
}

// Split text into words
function splitWords(text) {
    return text.split(/\s+/).filter(word => word.length > 0);
}

// Create overlapping chunks
function getChunks(words, W) {
    const chunks = [];
    for (let i = 0; i + W <= words.length; i++) {
        let chunk = '';
        for (let j = 0; j < W; j++) {
            chunk += words[i + j] + ' ';
        }
        chunks.push(chunk.trim());
    }
    return chunks;
}

// Polynomial rolling hash function (same as C++ version)
const P = 31;
const MOD = 1000000009;

function getHash(s) {
    let h = 0;
    let p_pow = 1;
    for (let c of s) {
        h = (h + (c.charCodeAt(0) - 'a'.charCodeAt(0) + 1) * p_pow) % MOD;
        p_pow = (p_pow * P) % MOD;
    }
    return h;
}

// String matching function
function isMatch(a, b) {
    return a === b;
}

// Main analysis function
function analyzeDocuments() {
    // Show loading
    document.getElementById('loading').style.display = 'block';
    document.getElementById('resultsSection').style.display = 'none';
    
    // Simulate processing time for better UX
    setTimeout(() => {
        performAnalysis();
    }, 1000);
}

function performAnalysis() {
    try {
        // Normalize text
        const text1 = normalizeText(file1Content);
        const text2 = normalizeText(file2Content);
        
        // Split into words
        const words1 = splitWords(text1);
        const words2 = splitWords(text2);
        
        // Get chunk size
        const chunkSize = parseInt(document.getElementById('chunkSize').value);
        
        // Validate chunk size
        if (chunkSize > words1.length || chunkSize > words2.length) {
            alert('Chunk size too large for the files. Using minimum possible size.');
            chunkSize = Math.min(words1.length, words2.length);
        }
        
        // Get chunks
        const chunks1 = getChunks(words1, chunkSize);
        const chunks2 = getChunks(words2, chunkSize);
        
        if (chunks1.length === 0 || chunks2.length === 0) {
            alert('Cannot create chunks with given size');
            return;
        }
        
        // Store hashes of file1 chunks
        const hashSet = new Set();
        for (let c of chunks1) {
            hashSet.add(getHash(c));
        }
        
        // Count matches
        let matches = 0;
        for (let c of chunks2) {
            const h = getHash(c);
            if (hashSet.has(h)) {
                // Double check with string comparison
                for (let c1 of chunks1) {
                    if (isMatch(c, c1)) {
                        matches++;
                        break;
                    }
                }
            }
        }
        
        // Calculate percentage
        const plagiarism = chunks2.length > 0 ? (matches * 100.0) / chunks2.length : 0;
        
        // Display results
        displayResults(words1, words2, chunks1, chunks2, matches, plagiarism);
        
    } catch (error) {
        alert('Error during analysis: ' + error.message);
    } finally {
        // Hide loading
        document.getElementById('loading').style.display = 'none';
    }
}

// Display analysis results
function displayResults(words1, words2, chunks1, chunks2, matches, plagiarism) {
    // Update stats
    document.getElementById('file1-stats').textContent = `${words1.length} words, ${chunks1.length} chunks`;
    document.getElementById('file2-stats').textContent = `${words2.length} words, ${chunks2.length} chunks`;
    document.getElementById('chunks-stats').textContent = `${chunkSize} words per chunk`;
    
    // Update percentage and status
    document.getElementById('percentage').textContent = `${plagiarism.toFixed(2)}%`;
    
    let status = '';
    let statusClass = '';
    
    if (plagiarism === 0) {
        status = 'No plagiarism detected';
        statusClass = 'no-plagiarism';
    } else if (plagiarism < 10) {
        status = 'Low similarity';
        statusClass = 'low-similarity';
    } else if (plagiarism < 30) {
        status = 'Moderate similarity';
        statusClass = 'moderate-similarity';
    } else if (plagiarism < 60) {
        status = 'High similarity';
        statusClass = 'high-similarity';
    } else {
        status = 'Potential plagiarism detected';
        statusClass = 'plagiarism';
    }
    
    const statusElement = document.getElementById('status');
    statusElement.textContent = status;
    statusElement.className = `status ${statusClass}`;
    
    // Update progress bar
    document.getElementById('progressBar').style.width = `${Math.min(plagiarism, 100)}%`;
    
    // Update analysis details
    const details = `
        <p><strong>Analysis Summary:</strong></p>
        <ul>
            <li>File 1 contains ${words1.length} words and ${chunks1.length} chunks</li>
            <li>File 2 contains ${words2.length} words and ${chunks2.length} chunks</li>
            <li>Chunk size: ${document.getElementById('chunkSize').value} words</li>
            <li>Matching chunks found: ${matches}</li>
            <li>Similarity percentage: ${plagiarism.toFixed(2)}%</li>
        </ul>
        <p><strong>Algorithm Used:</strong></p>
        <ul>
            <li>Text normalization (remove punctuation, lowercase)</li>
            <li>Word splitting and chunk creation</li>
            <li>Polynomial rolling hash (P=31, MOD=1e9+9)</li>
            <li>Hash-based comparison with string verification</li>
        </ul>
    `;
    
    document.getElementById('analysisDetails').innerHTML = details;
    
    // Show results
    document.getElementById('resultsSection').style.display = 'block';
}

// Add some sample text for testing
function addSampleText() {
    const sample1 = `The quick brown fox jumps over the lazy dog. This is a sample text document that contains various sentences and paragraphs. The purpose of this document is to test the plagiarism detection algorithm.`;
    
    const sample2 = `A lazy dog was jumped over by a quick brown fox. This sample text document contains various sentences and paragraphs for testing purposes. The main goal of this document is to test the plagiarism detection algorithm.`;
    
    // Create and download sample files
    downloadTextFile(sample1, 'sample1.txt');
    downloadTextFile(sample2, 'sample2.txt');
}

// Helper function to download text files
function downloadTextFile(content, filename) {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners
    document.getElementById('file1').addEventListener('change', () => readFile(1));
    document.getElementById('file2').addEventListener('change', () => readFile(2));
    
    // Add sample text button (optional)
    const sampleBtn = document.createElement('button');
    sampleBtn.textContent = '📄 Download Sample Files';
    sampleBtn.onclick = addSampleText;
    sampleBtn.style.cssText = `
        background: #28a745;
        margin-top: 10px;
        font-size: 0.9rem;
        padding: 10px;
    `;
    document.querySelector('.settings').appendChild(sampleBtn);
});
