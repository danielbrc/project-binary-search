import Node from "./node.js";

class Tree {
  constructor(array) {
    const sortedArray = this.sortedArray(array);
    const size = sortedArray.length;
    this.root = this.buildTree(sortedArray);
  }

  sortedArray(array) {
    return Array.from(new Set(array)).sort((a, b) => a - b);
  }

/*
Input:  arr[] = [1, 5, 9, 14, 23, 27] / length = 6
buildTree(arr);
Output: [[9], [1, 23], [N, 5, 14, 27]]
*/

  buildTree(array) {
    const size = array.length;

    if(size == 0) return null;

    const mid = Math.round(size / 2) - 1;

    if(!array[mid]) return null;

    const root = new Node(array[mid]);
    root.left = this.buildTree(array.slice(0,mid));
    root.right = this.buildTree(array.slice(mid+1));

    return root;
  };

  prettyPrint(node = this.root, prefix = '', isLeft = true) {

    if (node === null) {
      return;
    }
    if (node.right !== null) {
      this.prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
    }
    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
    if (node.left !== null) {
      this.prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }
  };

  insert(value) {
    const temp = new Node(value);
    let current = this.root;

    if (current === null) return temp;

    while(current !== null) {
      if(current.data > value && current.left !== null) {
        current = current.left;
      } else if(current.data < value && current.right !== null) {
        current = current.right;
      } else {
        break;
      }
    }

    if (current.data > value) {
      current.left = temp
    } else {
      current.right = temp
    };

    return current;
  };

  deleteItem(value, root = this.root) {
    if (root === null) return root;

    if (root.data > value){
      root.left = this.deleteItem(value, root.left);

    } else if (root.data < value) {
      root.right = this.deleteItem(value, root.right);

    } else {
      if (root.left === null) {
        return root.right;
      };

      if (root.right === null) {
        return root.left;
      }

      const successor = this.getSuccessor(root);
      root.data = successor.data;
      root.right = this.deleteItem(successor.data, root.right);
    }
    return root;
  };

  getSuccessor(node) {
    node = node.right;

    while(node !== null && node.left !== null) {
      node = node.left;
    }
    return node;
  }

  find(value) {
    let root = this.root;
    const result = null;

    while(root !== null){
      if(root.data > value){
        root = root.left;
      } else if(root.data < value) {
        root = root.right;
      } else {
        break;
      }
    }

    return root;
  }

  testCallback(callback) {
    if(!callback || typeof callback !== 'function') {
      throw new Error('a function is needed!');
    }
  }

  //Breadth-first
  levelOrderForEach(callback, queue = [this.root]) {

    this.testCallback(callback);
    
    while (queue.length) {
      const node = queue.shift();

      callback(node);

      if (node.left) { 
        queue.push(node.left)
      };

      if (node.right) {
        queue.push(node.right)
      };
    }
  }

  // Breadth-first Recursive
  levelOrderForEachRecursive(callback, queue = [this.root], index = 0) {
    this.testCallback(callback);

    if (!queue) {
      throw new Error ("No root found.")
    } else {
      if (index >= queue.length) return;

      const node = queue[index]
      callback(index,' -',node.data)

      if (node.left) {queue.push(node.left)}
      if (node.right) {queue.push(node.right)}

      this.levelOrderForEachRecursive(callback, queue, index + 1)
    }
  }

  // Inorder <LDR>
  inOrderForEach(callback, node = this.root) {
    // console.log('??? ',node);
    this.testCallback(callback);

    if (node !== null) {
      this.inOrderForEach(callback, node.left);
      callback(node);
      this.inOrderForEach(callback, node.right);
    }
  }

  // Preorder <DLR>
  preOrderForEach(callback, node = this.root) {
    this.testCallback(callback);

    if (node !== null) {
      callback(node);
      this.preOrderForEach(callback, node.left);
      this.preOrderForEach(callback, node.right);
    }
  }

  // Postorder <LRD>
  postOrderForEach(callback, node = this.root) {
    this.testCallback(callback);

    if (node !== null) {
      this.preOrderForEach(callback, node.left);
      this.preOrderForEach(callback, node.right);
      callback(node);
    }
  }

  height(value, node = this.root) {

    if (node === null) return null; 

    if (node.data === value) {
      const leftHeight = this.height(node.left?.data, node.left);
      const rightHeight = this.height(node.right?.data, node.right);
      return 1 + Math.max(leftHeight, rightHeight);

    } else if (value < node.data) {
      return this.height(value, node.left);
    } else {
      return this.height(value, node.right);
    }
  }

  depth(value) {
    let count = 1;
    let node = this.root;

    while(node !== null) {
      if (node.data == value) {
        return count;
      } else if(value < node.data) {
        node = node.left;
      } else if(value > node.data) {
        node = node.right;
      }
      count += 1;

      if(node == null){
        return node;
      }
    }
  }

  isBalanced(node = this.root) {

    if(node === null) return true;

    const leftHeight = this.height(node.left?.data, node.left);
    const rightHeight = this.height(node.right?.data, node.right);

    if(Math.abs(leftHeight - rightHeight) > 1) return false;

    return this.isBalanced(node.left) && this.isBalanced(node.right);
  }

  traversal(node = this.root) {
    let array = [];

    if(node === null) return array;

    const leftNode = this.traversal(node.left);
    const rightNode = this.traversal(node.right);

    array = [node.data, ...leftNode, ...rightNode];

    return array;
  }

  rebalance() {
    const traversalArray = this.traversal();
    const sortedArray = this.sortedArray(traversalArray);

    this.root = this.buildTree(sortedArray);
  }
}

export default Tree;

