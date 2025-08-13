import React from 'react';

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  updateDoc,
} from 'firebase/firestore';

import { db } from '../../../../firebase';
import { List } from '../../../../types/list';
import { Task } from '../../../../types/task';

interface Props {
  fetchLists: () => Promise<void>;
  lists: List[];
  tasks: { [listId: string]: Task[] };
  userEmail: string;
}

export const Lists: React.FC<Props> = ({
  fetchLists,
  lists,
  tasks,
  userEmail,
}) => {
  const deleteListById = async (id: string) => {
    await deleteDoc(doc(db, 'lists', id));

    fetchLists();
  };

  // Tasks
  const addTask = async (listId: string, title: string) => {
    await addDoc(collection(db, 'lists', listId, 'tasks'), {
      title,
      description: '',
      completed: false,
      createdAt: new Date(),
    });

    fetchLists();
  };

  const toggleTask = async (
    listId: string,
    taskId: string,
    completed: boolean,
  ) => {
    await updateDoc(doc(db, 'lists', listId, 'tasks', taskId), { completed });

    fetchLists();
  };

  const deleteTaskById = async (listId: string, taskId: string) => {
    await deleteDoc(doc(db, 'lists', listId, 'tasks', taskId));

    fetchLists();
  };

  // Add member
  const addMember = async (
    listId: string,
    email: string,
    role: 'admin' | 'viewer',
  ) => {
    await updateDoc(doc(db, 'lists', listId), { [`members.${email}`]: role });

    fetchLists();
  };

  return (
    <>
      {lists.map(list => (
        <div key={list.id} className='border p-2 mb-4'>
          <div className='flex justify-between items-center mb-2'>
            <span className='font-bold'>{list.name}</span>
            {list.members[userEmail] === 'admin' && (
              <button
                onClick={() => deleteListById(list.id)}
                className='bg-red-500 text-white px-2 py-1 rounded'
              >
                Видалити
              </button>
            )}
          </div>

          <div className='mb-2'>
            <input
              type='text'
              placeholder='Нове завдання'
              className='border p-1 mr-2'
              id={`new-task-${list.id}`}
            />

            <button
              onClick={() => {
                const input = document.getElementById(
                  `new-task-${list.id}`,
                ) as HTMLInputElement;

                if (input?.value) {
                  addTask(list.id, input.value);
                }

                if (input) {
                  input.value = '';
                }
              }}
              className='bg-blue-500 text-white px-2 py-1 rounded'
            >
              Додати завдання
            </button>
          </div>

          {tasks[list.id]?.map(task => (
            <div
              key={task.id}
              className='flex justify-between items-center mb-1'
            >
              <div>
                <input
                  type='checkbox'
                  checked={task.completed}
                  onChange={() => toggleTask(list.id, task.id, !task.completed)}
                />

                <span
                  className={`ml-2 ${task.completed ? 'line-through' : ''}`}
                >
                  {task.title}
                </span>
              </div>

              {list.members[userEmail] === 'admin' && (
                <button
                  onClick={() => deleteTaskById(list.id, task.id)}
                  className='bg-red-500 text-white px-2 py-1 rounded'
                >
                  Видалити
                </button>
              )}
            </div>
          ))}

          {list.members[userEmail] === 'admin' && (
            <div className='mt-2'>
              <input
                type='email'
                placeholder='Додати email'
                id={`member-${list.id}`}
                className='border p-1 mr-2'
              />

              <select id={`role-${list.id}`} className='border p-1 mr-2'>
                <option value='admin'>Admin</option>
                <option value='viewer'>Viewer</option>
              </select>

              <button
                onClick={() => {
                  const emailInput = document.getElementById(
                    `member-${list.id}`,
                  ) as HTMLInputElement;

                  const roleSelect = document.getElementById(
                    `role-${list.id}`,
                  ) as HTMLSelectElement;

                  if (emailInput?.value && roleSelect?.value) {
                    addMember(
                      list.id,
                      emailInput.value,
                      roleSelect.value as 'admin' | 'viewer',
                    );
                  }

                  if (emailInput) {
                    emailInput.value = '';
                  }
                }}
                className='bg-yellow-500 text-white px-2 py-1 rounded'
              >
                Додати користувача
              </button>
            </div>
          )}
        </div>
      ))}
    </>
  );
};
