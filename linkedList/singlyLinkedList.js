import { Node } from "./node.js";

export class SinglyLinkedList {
  constructor() {
    this._size = 0;
    this.head = null;
    this.tail = null;
  }

  /**
   *  adds a new node containing value to the end of the list
   */

  append(value) {
    const newNode = new Node(value);
    //check it linkeddList is empty
    if (!this.head) {
      this.head = this.tail = newNode;
    } else {
      let current = this.head;
      while (current.nextNode) {
        current = current.nextNode;
      }
      current.nextNode = newNode;
      this.tail = newNode;
    }

    this._size++;
    console.log("Head:", this.head, "Tail:", this.tail, "Size:", this._size);

    //else add item to tail and create a new tail with nextNode set to null
  }

  /**
   * adds a new node containing value to the start of the list
   * @param {*} value
   */
  prepend(value) {
    //create new node
    const newNode = new Node(value);
    //chck if list is empty
    if (!this.head) {
      //add new node to the new head
      this.head = newNode;
      this.tail = newNode;
    } else {
      let temp = this.head;
      this.head = newNode;

      this.head.nextNode = temp;
    }

    this._size++;

    console.log("Head:", this.head, "Tail:", this.tail, "Size:", this._size);
    console.log("Your linked list is of size", this.size());
  }

  /**
   *
   * returns the total number of nodes in the list
   */
  size() {
    return this._size;
  }
  /**
   * returns the first node in the list
   *
   */
  head() {
    return this.head;
  }
  /**
   *
   * returns the last node in the list
   */
  tail() {
    return this.tail;
  }

  /**
   *
   * returns the node at the given index
   */
  at(index) {
    //check if list is empty or if index is greater than the current size of the list
    if (!this.head || index >= this._size) {
      return null;
    }
    //else
    else {
      //initialize count and set it to 0, set current to this.head
      let count = 0;
      let currentNode = this.head;
      //iterate until the reach the required index
      while (count < index) {
        currentNode = currentNode.nextNode;
        count += 1;
      }
      console.log("At:", currentNode);
      return currentNode;
    }
  }
  /**
   *
   * removes the last element from the list
   */
  pop() {
    //remove current tail and set tail to the previous element
    let prev = this.head;
    let current = this.head.nextNode;

    while (current.nextNode) {
      prev = current;
      current = current.nextNode;
    }

    prev.nextNode = null;
    this.tail = prev;
    this.tail.next = null;

    this._size--;
    console.log("Size:", this._size, "Popped: ", current.value);

    return current.value;
  }
  /**
   *
   * returns true if the passed in value is in the list and otherwise returns false.
   */
  contains(value) {
    let current = this.head;

    if (!this._size) {
      return null;
    }

    while (current.nextNode) {
      if (current.value === value) {
        // console.log("true", value, current.value);
        return true;
      }
      current = current.nextNode;
    }
    return false;
  }
  /**
   *
   * returns the index of the node containing value, or null if not found.
   */
  find(value) {
    //check if

    if (!this._size) {
      return null;
    }

    let current = this.head;
    let count = 0;

    while (current) {
      //increase count
      if (value == current.value) {
        console.log("Found at index:", count);
        return count;
      }
      current = current.nextNode;
      count++;
    }
    return null;
  }
  /**
 * represents your LinkedList objects as strings, so you can print them out and preview them in the console. The format should be: 
 ( value ) -> ( value ) -> ( value ) -> null
 * 
 */
  toString() {
    let str = "";

    if (!this._size) {
      return null;
    }

    let current = this.head;

    while (current) {
      str += "(" + current.value + ")" + (current.nextNode ? " -> " : "");
      current = current.nextNode;
    }
    return str;
  }

  /**
   *
   * that inserts a new node with the provided value at the given index.
   */
  insertAt(value, index) {
    //create new node

    let newNode = new Node(value);

    if (!this._size) {
      return null;
    }

    let current = this.head;
    let count = 0;

    while (count < index) {
      current = current.nextNode;
      count++;
    }

    let temp = current.nextNode;
    current.nextNode = newNode;
    newNode.nextNode = temp;

    console.log(this.toString());
  }
  /**
   *
   * that removes the node at the given index.
   */
  removeAt(index) {
    //check if empty and if that index exist;

    if (!this._size || index >= this._size) {
      return null;
    }

    let current = this.head;
    let count = 0;

    if(index === 0){
      this.head = this.head.nextNode;
      this._size--;
      return;
    }

    while (count < index-1 && current.nextNode!= null) {
      current = current.nextNode;
      count++;
    }

    current.nextNode = current.nextNode.nextNode;

    this._size--;
    console.log(this.toString());
  }
}
