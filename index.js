/**
 * Count Items Matching a Rule
 *
 * Given an array of items where each item is [type, color, name],
 * and a rule defined by ruleKey and ruleValue, return the number of
 * items that match the rule.
 *
 * @param {string[][]} items
 * @param {"type"|"color"|"name"} ruleKey
 * @param {string} ruleValue
 * @returns {number}
 */
function countMatches(items, ruleKey, ruleValue) {
//     const keyIndex =
//     ruleKey === "type" ? 0 :
//     ruleKey === "color" ? 1 :
//     2;

//   // Step 2: Filter items that match and count them
//   return items.filter(item => item[keyIndex] === ruleValue).length;
// }

module.exports = countMatches;

//couldn't do with method 
//  const countMatches = (items, ruleKey, ruleValue) => {
//      let num = 0
//      items.filter((item) => {
//          if( ruleKey === 'type' && item === ruleValue[0]) {
//               num++
//          } else if(ruleKey === 'color' && item === ruleValue[1]) {
//               num++
//          } else if (ruleKey === 'name' && item === ruleValue[2]){
//                 return num++    
//      }
// })
// };


//without method 
let num = 0
for(let i = 0; i < items.length; i++) {
    if(ruleKey === 'type' && ruleValue === items[i] [0]) {
         num += 1
    } else if (ruleKey === 'color' && ruleValue === items[i] [1]) {
         num += 1
    } else if (ruleKey === 'name' && ruleValue === items[i] [2]) {
         num += 1
    }
}
    return num
}

/* 
items = [
  ["phone","blue","pixel"],
  ["computer","silver","lenovo"],
  ["phone","gold","iphone"], 
]
ruleKey = "color", ruleValue = "silver"

ruleKey == "type" and ruleValue == type i.
ruleKey == "color" and ruleValue == color i.
ruleKey == "name" and ruleValue == name i

items[i] = [type i, color i, name i]
*/


// const keyIndex =
// ruleKey === 'type' ? 0 :
// ruleKey === 'color' ? 1 :
// 2

//OR

// let keyIndex; // we want keyIndex to be equal to 0, 1, or 2
// if (ruleKey === 'type') {
//   keyIndex = 0
// } else if (ruleKey === 'color') {
//   keyIndex = 1
// } else {
//   keyIndex = 2
// }

// //step 2

// let filtered = items.filter(item => item[keyIndex] === ruleValue).length
// return filtered 
// }

