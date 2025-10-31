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
    const keyIndex =
    ruleKey === "type" ? 0 :
    ruleKey === "color" ? 1 :
    2;

  // Step 2: Filter items that match and count them
  return items.filter(item => item[keyIndex] === ruleValue).length;
}

module.exports = countMatches;

const countMatches = (items, ruleKey, ruleValue) => {
//     let num = 0
//     items.filter((item) => {
//         if( ruleKey === 'type' && item === ruleValue[0]) {
//              num++
//         } else if(ruleKey === 'color' &&item === ruleValue[1]) {
//              num++
//         } else if (ruleKey === 'name' &&item === ruleValue[2]){
                return num++    
//     })
// };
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
