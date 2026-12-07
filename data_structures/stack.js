// 1. Stack implementation using array
const SIZE = 5;

class ArrayStack {
  constructor() {
    this.arr = new Array(SIZE);
    this.top = -1;
  }

  isEmpty() {
    return this.top === -1;
  }

  isFull() {
    return this.top === SIZE - 1;
  }

  push(element) {
    if (this.isFull()) {
      console.log("Stack is full. Cannot push element");
      return false;
    }
    this.top++;
    this.arr[this.top] = element;
    return true;
  }

  pop() {
    if (this.isEmpty()) {
      console.log("Stack is empty.");
      return null;
    }
    const temp = this.arr[this.top];
    this.top--;
    return temp;
  }

  peek() {
    if (this.isEmpty()) {
      console.log("Stack is empty.");
      return null;
    }
    return this.arr[this.top];
  }

  count() {
    return this.top + 1;
  }

  display() {
    for (let i = this.top; i >= 0; i--) {
      console.log(this.arr[i]);
    }
  }
}

const stack = new ArrayStack();
stack.push(10);
stack.push(20);
stack.push(30);
console.log("Top element:", stack.peek());
console.log("Popped:", stack.pop());
console.log("Count:", stack.count());
stack.display();

// 2. Stack implementation using linked list
class Node {
  constructor(data) {
    this.data = data;
    this.link = null;
  }
}

class LinkedStack {
  constructor() {
    this.top = null;
  }

  isEmpty() {
    return this.top === null;
  }

  isFull() {
    return false; // never full, nodes are created as needed
  }

  push(element) {
    const temp = new Node(element);
    temp.link = this.top;
    this.top = temp;
    return true;
  }

  pop() {
    if (this.isEmpty()) {
      console.log("Stack is empty.");
      return null;
    }
    const temp = this.top;
    this.top = this.top.link;
    return temp.data;
  }

  peek() {
    if (this.isEmpty()) {
      console.log("Stack is empty.");
      return null;
    }
    return this.top.data;
  }

  count() {
    let numberOfElements = 0;
    let temp = this.top;
    while (temp !== null) {
      numberOfElements++;
      temp = temp.link;
    }
    return numberOfElements;
  }

  display() {
    if (this.isEmpty()) {
      console.log("Stack is empty.");
      return;
    }
    let temp = this.top;
    while (temp !== null) {
      console.log(temp.data);
      temp = temp.link;
    }
  }
}

const linkedStack = new LinkedStack();
linkedStack.push(10);
linkedStack.push(20);
linkedStack.push(30);
console.log("Top element:", linkedStack.peek());
console.log("Popped:", linkedStack.pop());
console.log("Count:", linkedStack.count());
linkedStack.display();
