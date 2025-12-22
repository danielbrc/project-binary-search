import Tree from "./binary-search.js";

function randomArray(size = 10, bigger = 0) {
  const arr = [];
  for (let i = 0; i < size; i++) {
    arr.push(Math.floor(Math.random() * 100) + bigger);
  }
  return arr;
}

let arr = randomArray();
console.log('created array: ', arr);
let tree = new Tree(arr);
tree.prettyPrint();
console.log('the Tree is : ', tree.isBalanced() ? 'balanced' : 'unbalanced');

console.log('< Level Order >');
tree.levelOrderForEach(node => console.log(node.data));

console.log('< Pre Order >');
tree.preOrderForEach(node => console.log(node.data));

console.log('< Post Order >');
tree.postOrderForEach(node => console.log(node.data));

console.log('< In Order >');
tree.inOrderForEach(node => console.log(node.data));


randomArray(5, 100).forEach(num => tree.insert(num));
tree.prettyPrint();
console.log('the Tree is: ', tree.isBalanced() ? 'balanced' : 'unbalanced');

tree.rebalance();
tree.prettyPrint();
console.log('the Tree is: ', tree.isBalanced() ? 'balanced' : 'unbalanced');

console.log('< Level Order >');
tree.levelOrderForEach(node => console.log(node.data));

console.log('< Pre Order >');
tree.preOrderForEach(node => console.log(node.data));

console.log('< Post Order >');
tree.postOrderForEach(node => console.log(node.data));

console.log('< In Order >');
tree.inOrderForEach(node => console.log(node.data));
