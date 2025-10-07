// illustrates forms, lists, etc.
// THE WHOLE POINT OF THIS IS THE ATTRIBUTE 'key' ON LINE

import * as React from "react";
import { useState } from "react";
import { Heading, VStack } from "@chakra-ui/react";

import { ToDoItem } from "./types";
import { ToDoItemEntryForm } from "./ToDoItemEntryForm";
import { ToDoListDisplay } from "./ToDoListDisplay";
// import { ToDoListDisplay } from './ToDoListDisplayBad';

export default function ToDoApp() {
  const [todoList, setTodolist] = useState<ToDoItem[]>([]);
  const [itemKey, setItemKey] = useState<number>(0); // first unused key
  const [inputValue, setInputValue] = useState<string>("");

  function handleAdd(title: string, priority: string) {
    if (title === "") {
      return;
    } // ignore blank button presses
    setTodolist(
      todoList.concat({ title: title, priority: priority, key: itemKey })
    );
    setItemKey(itemKey + 1);
  }

  function handleDelete(targetKey: number) {
    const newList = todoList.filter((item) => item.key != targetKey);
    setTodolist(newList);
  }

  function sortList() {
    const newList = [...todoList].sort(
      (a, b) => Number(a.priority) - Number(b.priority)
    );
    setTodolist(newList);
  }

  function handlePriorityDelete(targetPriority: string) {
    const newList = todoList.filter((item) => item.priority <= targetPriority);
    setTodolist(newList);
  }

  return (
    <VStack>
      <Heading>TODO List</Heading>
      <ToDoItemEntryForm onAdd={handleAdd} />
      <ToDoListDisplay items={todoList} onDelete={handleDelete} />
      <button onClick={() => sortList()}>Sort Todo Items</button>

      <div>
        <input
          type="number"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          placeholder="Delete Above..."
        />
        <button onClick={() => handlePriorityDelete(inputValue)}>Submit</button>
      </div>
    </VStack>
  );
}
