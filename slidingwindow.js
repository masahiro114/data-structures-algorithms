
function lengthOfLongestSubstring(string) {
    const windowChars = new Set();
    let left = 0;
    let maxLength = 0;

    for (let right = 0; right < string.length; right++) {
        const currentChar = string[right];
        console.log(`Right: ${right}, Char: ${currentChar}, Window: [${[...windowChars].join(", ")}]`);

        // If the character is already in the set, shrink the window from the left
        while (windowChars.has(currentChar)) {
            console.log(`  Removing Char: ${string[left]} at Left: ${left}`);
            windowChars.delete(string[left]);
            left++;
        }

        // Add the current character to the set
        windowChars.add(currentChar);
        // Update max length if needed
        maxLength = Math.max(maxLength, right - left + 1);
        console.log(`  Updated Window: [${[...windowChars].join(", ")}], Max Length: ${maxLength}`);
    }

    return maxLength;
}

console.log(lengthOfLongestSubstring("abcabcbb")); 
// Expected: 3
// Explanation: "abc"

console.log(lengthOfLongestSubstring("bbbbb"));
// Expected: 1
// Explanation: "b"

console.log(lengthOfLongestSubstring("pwwkew"));
// Expected: 3
// Explanation: "wke"

console.log(lengthOfLongestSubstring(""));
// Expected: 0
// Explanation: empty string

console.log(lengthOfLongestSubstring("au"));
// Expected: 2
// Explanation: "au"

console.log(lengthOfLongestSubstring("dvdf"));
// Expected: 3
// Explanation: "vdf"