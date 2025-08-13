import React, { useEffect, useState } from 'react';

import { collection, getDocs } from 'firebase/firestore';

import { db } from '../../firebase';
import { useAppSelector } from '../../store/store';
import { List } from '../../types/list';
import { Task } from '../../types/task';

import { AddNewList } from './components/AddNewList';
import { Lists } from './components/Lists';
import { Logout } from './components/Logout/Logout';

export const Dashboard: React.FC = () => {
  const user = useAppSelector(state => state.user);
  const userEmail = user?.email ?? '';

  const [lists, setLists] = useState<List[]>([]);

  const [tasks, setTasks] = useState<{ [listId: string]: Task[] }>({});

  // Fetch lists and tasks
  const fetchLists = async () => {
    const snapshot = await getDocs(collection(db, 'lists'));

    const listsData: List[] = snapshot.docs.map(d => {
      const data = d.data() as Omit<List, 'id'>;
      return { id: d.id, ...data };
    });

    setLists(listsData);

    const tasksData: { [listId: string]: Task[] } = {};

    for (const list of listsData) {
      const taskSnapshot = await getDocs(
        collection(db, 'lists', list.id, 'tasks'),
      );

      tasksData[list.id] = taskSnapshot.docs.map(td => {
        const data = td.data() as Omit<Task, 'id'>;
        return { id: td.id, ...data };
      });
    }

    setTasks(tasksData);
  };

  useEffect(() => {
    fetchLists();
  }, []);

  // Lists

  const addNewListProps = { userEmail, fetchLists };
  const listsProps = { fetchLists, lists, tasks, userEmail };

  return (
    <div className='p-4'>
      <h1 className='text-xl font-bold mb-4'>Вітаю, {userEmail}</h1>

      <AddNewList {...addNewListProps} />
      <Lists {...listsProps} />
      <Logout />
    </div>
  );
};
