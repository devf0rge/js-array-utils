
// Simple utility functions for arrays

// Removes duplicates from an array
function removeDuplicates(arr) {
  return [...new Set(arr)];
}

// Finds the maximum number in an array
function findMax(arr) {
  if (arr.length === 0) return null;
  return Math.max(...arr);
}

module.exports = { removeDuplicates, findMax };
