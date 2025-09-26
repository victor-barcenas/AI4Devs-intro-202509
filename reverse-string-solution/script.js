// Get DOM elements
const textInput = document.getElementById('textInput');
const reverseBtn = document.getElementById('reverseBtn');
const result = document.getElementById('result');
const copyBtn = document.getElementById('copyBtn');
const copyMessage = document.getElementById('copyMessage');

// Function to reverse string
function reverseString(str) {
    return str.split('').reverse().join('');
}

// Function to handle reverse button click
function handleReverse() {
    const inputText = textInput.value;
    if (inputText.trim() === '') {
        result.textContent = 'Please enter some text to reverse.';
        copyBtn.disabled = true;
    } else {
        const reversed = reverseString(inputText);
        result.textContent = reversed;
        copyBtn.disabled = false;
    }
    copyMessage.textContent = '';
}

// Function to handle real-time input changes
function handleInputChange() {
    const inputText = textInput.value;
    
    // Only reverse if the string has a minimum length of 3
    if (inputText.length >= 3) {
        const reversed = reverseString(inputText);
        result.textContent = reversed;
        copyBtn.disabled = false;
    } else {
        // Clear result if less than 3 characters
        result.textContent = '';
        copyBtn.disabled = true;
    }
    
    // Clear any previous copy messages
    copyMessage.textContent = '';
}

// Function to handle copy button click
function handleCopy() {
    const resultText = result.textContent;
    if (resultText && resultText !== 'Please enter some text to reverse.') {
        navigator.clipboard.writeText(resultText).then(function() {
            copyMessage.textContent = 'Copied to clipboard!';
            copyMessage.className = 'success-message';
            setTimeout(() => {
                copyMessage.textContent = '';
            }, 2000);
        }).catch(function(err) {
            console.error('Failed to copy: ', err);
            copyMessage.textContent = 'Failed to copy to clipboard.';
            copyMessage.style.color = 'red';
        });
    }
}

// Function to handle Enter key press
function handleKeyPress(e) {
    if (e.key === 'Enter') {
        handleReverse();
    }
}

// Initialize the application
function init() {
    // Add event listeners
    reverseBtn.addEventListener('click', handleReverse);
    copyBtn.addEventListener('click', handleCopy);
    textInput.addEventListener('keypress', handleKeyPress);
    
    // Add real-time input listener for automatic reversal
    textInput.addEventListener('input', handleInputChange);
    
    // Initially disable copy button
    copyBtn.disabled = true;
}

// Wait for DOM to be fully loaded before initializing
document.addEventListener('DOMContentLoaded', init);
