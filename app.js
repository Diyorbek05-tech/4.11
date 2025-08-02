// /**
//  * @param {string} haystack
//  * @param {string} needle
//  * @return {number}
//  */
// var strStr = function(haystack, needle) {
//     if(haystack.includes(needle)) {
//         return haystack.indexOf(needle);
//     }else{
//         return -1;
//     }
// };

//2
// /**
//  * @param {string} s
//  * @return {boolean}
//  */
// var isValid = function (s) {
//   const stack = [];
//   const complement = {
//     ')': '(',
//     '}': '{',
//     ']': '[',
//   };

//   for (let char of s) {
//     if (!complement[char]) {
//       stack.push(char);
//     } else if (stack.pop() !== complement[char]) {
//       return false;
//     }
//   }
//   return stack.length === 0;
// };

//3
/**
 * @param {string[]} strs
 * @return {string}
 */
 let sum="";
 var longestCommonPrefix = function(strs) {
    if (strs.length === 0) return "";
    let prefix = strs[0];
    for (let i = 1; i < strs.length; i++) {
        while (strs[i].indexOf(prefix) !== 0) {
            prefix = prefix.slice(0, -1);
            if (!prefix) return "";
        }
    }
    return prefix;
};


