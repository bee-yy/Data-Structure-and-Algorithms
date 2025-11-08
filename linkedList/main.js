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
