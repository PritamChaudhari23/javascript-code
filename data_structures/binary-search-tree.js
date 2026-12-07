const employees = [
  {
    id: 1042,
    name: "Aarav Sharma",
    age: 29,
    department: "Engineering",
    role: "Senior Frontend Developer",
    experience: 6,
    salary: 1850000,
    location: "Pune",
    skills: ["React", "JavaScript", "TypeScript", "Node.js"],
    status: "active",
  },
  {
    id: 1018,
    name: "Priya Mehta",
    age: 27,
    department: "Engineering",
    role: "Backend Developer",
    experience: 5,
    salary: 1620000,
    location: "Mumbai",
    skills: ["Node.js", "Express", "MongoDB", "AWS"],
    status: "active",
  },
  {
    id: 1087,
    name: "Rohan Desai",
    age: 36,
    department: "Engineering",
    role: "Engineering Manager",
    experience: 12,
    salary: 3200000,
    location: "Bangalore",
    skills: ["Java", "AWS", "Kubernetes", "System Design"],
    status: "active",
  },
  {
    id: 1005,
    name: "Sneha Patil",
    age: 26,
    department: "Quality",
    role: "QA Engineer",
    experience: 4,
    salary: 1250000,
    location: "Hyderabad",
    skills: ["Playwright", "Cypress", "Jest", "Selenium"],
    status: "active",
  },
  {
    id: 1063,
    name: "Vikram Joshi",
    age: 31,
    department: "Infrastructure",
    role: "DevOps Engineer",
    experience: 7,
    salary: 2100000,
    location: "Chennai",
    skills: ["Docker", "Kubernetes", "Jenkins", "Terraform", "AWS"],
    status: "active",
  },
  {
    id: 1095,
    name: "Neha Kapoor",
    age: 30,
    department: "Design",
    role: "Product Designer",
    experience: 6,
    salary: 1750000,
    location: "Delhi",
    skills: ["Figma", "UX Research", "Prototyping"],
    status: "active",
  },
  {
    id: 1029,
    name: "Karan Shah",
    age: 25,
    department: "Engineering",
    role: "Frontend Developer",
    experience: 3,
    salary: 1050000,
    location: "Ahmedabad",
    skills: ["React", "JavaScript", "Redux", "CSS"],
    status: "active",
  },
  {
    id: 1074,
    name: "Ananya Rao",
    age: 28,
    department: "Data",
    role: "Data Engineer",
    experience: 5,
    salary: 1900000,
    location: "Bangalore",
    skills: ["Python", "SQL", "Spark", "AWS"],
    status: "active",
  },
  {
    id: 1036,
    name: "Rahul Verma",
    age: 34,
    department: "Engineering",
    role: "Full Stack Developer",
    experience: 9,
    salary: 2350000,
    location: "Pune",
    skills: ["React", "Node.js", "MongoDB", "Docker"],
    status: "active",
  },
  {
    id: 1051,
    name: "Isha Nair",
    age: 24,
    department: "Marketing",
    role: "Marketing Analyst",
    experience: 2,
    salary: 850000,
    location: "Mumbai",
    skills: ["Excel", "SQL", "Power BI"],
    status: "active",
  },
  {
    id: 1102,
    name: "Aditya Kulkarni",
    age: 32,
    department: "Engineering",
    role: "Software Architect",
    experience: 10,
    salary: 2850000,
    location: "Pune",
    skills: ["JavaScript", "Node.js", "AWS", "System Design"],
    status: "active",
  },
  {
    id: 1011,
    name: "Meera Iyer",
    age: 29,
    department: "Finance",
    role: "Financial Analyst",
    experience: 6,
    salary: 1450000,
    location: "Chennai",
    skills: ["Excel", "SQL", "Power BI", "Python"],
    status: "inactive",
  },
];

class Node {
  constructor(employee) {
    this.data = employee;
    this.left = null;
    this.right = null;
  }
}

class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  // 1. Insert a node
  insert(employee) {
    const temp = new Node(employee);

    if (this.root === null) {
      this.root = temp;
      return;
    }

    let curr = this.root;
    let parent = null;
    while (curr !== null) {
      parent = curr;
      if (temp.data.id > curr.data.id) {
        curr = curr.right;
      } else {
        curr = curr.left;
      }
    }

    if (temp.data.id > parent.data.id) {
      parent.right = temp;
    } else {
      parent.left = temp;
    }
  }

  // 6. Inorder traversal (Left -> Root -> Right)
  inorder(t) {
    if (t === null) return "";
    return this.inorder(t.left) + t.data.id + " " + this.inorder(t.right);
  }

  // 7. Preorder traversal (Root -> Left -> Right)
  preorder(t) {
    if (t === null) return "";
    return t.data.id + " " + this.preorder(t.left) + this.preorder(t.right);
  }

  // 8. Postorder traversal (Left -> Right -> Root)
  postorder(t) {
    if (t === null) return "";
    return this.postorder(t.left) + this.postorder(t.right) + t.data.id + " ";
  }

  // 9. Search for element
  search(id) {
    let curr = this.root;
    while (curr !== null) {
      if (id === curr.data.id) {
        return curr.data;
      }
      if (id > curr.data.id) {
        curr = curr.right;
      } else {
        curr = curr.left;
      }
    }
    return null;
  }

  // Delete operations (2, 3, 4, 5)
  deleteNode(id) {
    // find the node (curr) and its parent
    let curr = this.root;
    let parent = null;
    while (curr !== null && curr.data.id !== id) {
      parent = curr;
      if (id > curr.data.id) {
        curr = curr.right;
      } else {
        curr = curr.left;
      }
    }

    if (curr === null) {
      console.log("Employee not found");
      return;
    }

    // 5. Delete node with 2 children
    if (curr.left !== null && curr.right !== null) {
      let successorParent = curr;
      let successor = curr.right;
      while (successor.left !== null) {
        successorParent = successor;
        successor = successor.left;
      }
      curr.data = successor.data;

      if (successorParent === curr) {
        successorParent.right = successor.right;
      } else {
        successorParent.left = successor.right;
      }
      return;
    }

    // 2. Delete leaf node
    if (curr.left === null && curr.right === null) {
      if (parent === null) {
        this.root = null;
      } else if (curr === parent.right) {
        parent.right = null;
      } else {
        parent.left = null;
      }
      return;
    }

    // 3. Delete node with 1 child (left)
    // 4. Delete node with 1 child (right)
    const child = curr.left !== null ? curr.left : curr.right;
    if (parent === null) {
      this.root = child;
    } else if (curr === parent.right) {
      parent.right = child;
    } else {
      parent.left = child;
    }
  }
}

const bst = new BinarySearchTree();

// 1. Insert a node
for (let i = 0; i < employees.length; i++) {
  bst.insert(employees[i]);
}

// 10. Display BST
console.log("Inorder:  ", bst.inorder(bst.root));
console.log("Preorder: ", bst.preorder(bst.root));
console.log("Postorder:", bst.postorder(bst.root));

// 9. Search for element
console.log("Search 1063:", bst.search(1063).name);
console.log("Search 9999:", bst.search(9999));

// 2. Delete leaf node
bst.deleteNode(1011);
console.log("After deleting 1011:", bst.inorder(bst.root));

// 4. Delete node with 1 child (right)
bst.deleteNode(1095);
console.log("After deleting 1095:", bst.inorder(bst.root));

// 5. Delete node with 2 children
bst.deleteNode(1042);
console.log("After deleting 1042:", bst.inorder(bst.root));
console.log("New preorder:", bst.preorder(bst.root));
