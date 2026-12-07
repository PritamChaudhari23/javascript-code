const CAPACITY = 5;

class Queue {
  constructor() {
    this.queue = new Array(CAPACITY);
    this.front = 0;
    this.rear = 0;
  }

  isEmpty() {
    return this.front === this.rear;
  }

  isFull() {
    return this.rear === CAPACITY;
  }

  enqueue(element) {
    if (this.isFull()) {
      console.log("Queue is full.");
      return false;
    }
    this.queue[this.rear] = element;
    this.rear++;
    return true;
  }

  dequeue() {
    if (this.isEmpty()) {
      console.log("Queue is already empty.");
      return;
    }
    console.log(
      "Element " + this.queue[this.front] + " deleted successfully from queue.",
    );
    for (let i = 0; i < this.rear - 1; i++) {
      this.queue[i] = this.queue[i + 1];
    }
    this.rear--;
  }

  frontElement() {
    return this.queue[this.front];
  }

  backElement() {
    return this.queue[this.rear - 1];
  }

  display() {
    if (this.isEmpty()) {
      console.log("Queue is empty.");
      return;
    }
    let output = "";
    for (let i = this.front; i < this.rear; i++) {
      output = output + this.queue[i] + " ";
    }
    console.log("Queue elements are : " + output);
  }
}

const q = new Queue();
q.enqueue(10);
q.enqueue(20);
q.enqueue(30);
q.display();
q.dequeue();
q.display();
console.log("Front:", q.frontElement());
console.log("Back:", q.backElement());
