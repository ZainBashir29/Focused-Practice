function firstNonRepeating(str) {
  const map = new Map();

  for (const char of str) {
    map.set(char, (map.get(char) ?? 0) + 1);
  }

  for (const [char, number] of map) {
    if (number == 1) {
      return char;
    }
  }

  return null;
}

console.log(firstNonRepeating("aabbcd"));
console.log(firstNonRepeating("aabb"));
console.log(firstNonRepeating(""));
console.log(firstNonRepeating("swiss"));
