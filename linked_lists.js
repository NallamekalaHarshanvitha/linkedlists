class node{
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class linkedList{
    constructor() {
        this.head = null;
        this.length = 0;
    }

isEmpty() {
    return this.length === 0;
}

getSize() {
    return this.length;
}

prepend(value) {
    const newNode = new node(value);
    if (this.isEmpty()) {
        this.head = newNode;
    } else {
        newNode.next = this.head;
        this.head = newNode;
    }
    this.length++;
}

append(value) {
    const newNode = new node(value);
    if (!this.head) {
        this.head = newNode;
    } else {
       let current = this.head;
       while (current.next) {
       current = current.next;
}
    current.next = newNode;
    }
    this.length++;
}

search(value) {
    let current = this.head;
    let index = 0;
    while (current) {
        if (current.value === value) return index;
        current = current.next;
        index++;
    }
    return -1;
}

printList() {
    if (this.isEmpty()) {
        console.log("Linked list is empty");
        return;
    }
    let current = this.head;
    const values = [];
    while (current) {
        values.push(current.value);
        current = current.next;
    }
    console.log("Linked List:", values.join(" -> "));
}
}

const list = new linkedList();
list.prepend(10);
list.prepend(20);
list.prepend(30);
list.append(80);
list.append(90);
console.log("Is the linked list empty? " + list.isEmpty());
console.log("Size of the linked list: " + list.getSize());
list.printList();
console.log("Index of 20: " + list.search(20));
console.log("Index of 100 (not found): " + list.search(100));