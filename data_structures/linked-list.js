class Node {
  constructor(data) {
    this.data = data;
    this.link = null;
  }
}

class List {
  constructor() {
    this.root = null;
  }

  // 1. Insert at beginning
  insertAtBeg(element) {
    const temp = new Node(element);
    temp.link = this.root; // right connection first
    this.root = temp; // left connection
    return true;
  }

  // 2. Insert at end (append)
  insertAtEnd(element) {
    const temp = new Node(element);

    if (this.root === null) {
      this.root = temp;
    } else {
      let p = this.root;
      while (p.link !== null) {
        p = p.link;
      }
      p.link = temp;
    }
    return true;
  }

  // 3. Insert at specific position
  insertAtPos(element, position) {
    const len = this.length();

    if (position < 1 || position > len) {
      console.log("Invalid location. Currently the list has " + len + " nodes");
      return false;
    }
    if (position === 1) {
      return this.insertAtBeg(element);
    }

    const temp = new Node(element);
    let p = this.root;
    let i = 1;
    while (i < position - 1) {
      p = p.link;
      i++;
    }

    temp.link = p.link; // right connection first
    p.link = temp; // left connection
    return true;
  }

  // 4. Delete from beginning
  deleteFromBeg() {
    if (this.root === null) {
      console.log("List is empty");
      return null;
    }
    const temp = this.root;
    this.root = temp.link;
    return temp.data;
  }

  // 5. Delete from end
  deleteFromEnd() {
    if (this.root === null) {
      console.log("List is empty");
      return null;
    }
    if (this.root.link === null) {
      const result = this.root.data;
      this.root = null;
      return result;
    }

    let p = this.root;
    let q = null;
    while (p.link !== null) {
      q = p;
      p = p.link;
    }

    q.link = null;
    return p.data;
  }

  // 6. Delete from specific position
  deleteFromPos(position) {
    const len = this.length();

    if (position < 1 || position > len) {
      console.log("Invalid location. Currently the list has " + len + " nodes");
    } else if (position === 1) {
      console.log("Item " + this.deleteFromBeg() + " deleted");
    } else if (position === len) {
      console.log("Item " + this.deleteFromEnd() + " deleted");
    } else {
      let p = this.root;
      let i = 1;
      while (i < position - 1) {
        p = p.link;
        i++;
      }

      const q = p.link;
      p.link = q.link;
      console.log("Item " + q.data + " deleted");
    }
  }

  // 7. Find list length
  length() {
    let count = 0;
    let temp = this.root;
    while (temp !== null) {
      count++;
      temp = temp.link;
    }
    return count;
  }

  // 8. Swap two nodes (the node at position and the one after it)
  swap(position) {
    const len = this.length();
    if (position < 2 || position >= len) {
      console.log("Swap works for positions 2 to " + (len - 1));
      return;
    }

    let p = this.root;
    let i = 1;
    while (i < position - 1) {
      p = p.link;
      i++;
    }

    const q = p.link;
    const r = q.link;

    q.link = r.link;
    r.link = q;
    p.link = r;

    this.display();
  }

  // 10. Search an element (returns position, or -1)
  search(element) {
    let temp = this.root;
    let position = 1;
    while (temp !== null) {
      if (temp.data === element) {
        return position;
      }
      temp = temp.link;
      position++;
    }
    return -1;
  }

  // 11. Display list
  display() {
    if (this.root === null) {
      console.log("List is empty");
      return;
    }

    let output = "";
    let temp = this.root;
    while (temp !== null) {
      output = output + temp.data + "->";
      temp = temp.link;
    }
    console.log(output);
  }

  // 12. Reverse the list (swaps data from both ends, like the file)
  reverse() {
    let i = 0;
    let j = this.length() - 1;
    let p = this.root;
    let q = this.root;

    while (i < j) {
      let k = 0;
      while (k < j) {
        q = q.link;
        k++;
      }

      const temp = p.data;
      p.data = q.data;
      q.data = temp;

      i++;
      j--;
      p = p.link;
      q = this.root;
    }

    this.display();
  }
}

const list = new List();

list.insertAtBeg(20);
list.insertAtBeg(10);
list.insertAtEnd(30);
list.insertAtEnd(40);
list.display();

list.insertAtPos(25, 3);
list.display();
console.log("Length:", list.length());

console.log("Deleted:", list.deleteFromBeg());
console.log("Deleted:", list.deleteFromEnd());
list.deleteFromPos(2);
list.display();

list.insertAtEnd(50);
list.insertAtEnd(60);
list.insertAtEnd(70);
list.display();

list.swap(2);
list.reverse();

console.log("Search 30:", list.search(30));
console.log("Search 99:", list.search(99));
