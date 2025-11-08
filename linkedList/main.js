//create linked list
import { SinglyLinkedList } from "./singlyLinkedList.js";
//add list nodes

let linkedList = new SinglyLinkedList();

//append()
linkedList.append(5);
linkedList.append(6);
linkedList.append(7);

//prepend()
linkedList.prepend(4);
//size()
// console.log(linkedList.size());
//at(index)
// console.log(linkedList.at(1));

//pop()
// linkedList.pop();
// linkedList.pop();

//contains()
// console.log(
//   linkedList.contains(5),
//   linkedList.contains(3),
//   linkedList.contains(4)
// );
//find()
console.log(linkedList.find(2), linkedList.find(7));

//toString()
// console.log(linkedList.toString());

//insertAt(value, index)
linkedList.insertAt("x", 2);

//removeAt(index) 
linkedList.removeAt(2);


// example uses class syntax - adjust as necessary
const list = new SinglyLinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");


console.log(list.toString());