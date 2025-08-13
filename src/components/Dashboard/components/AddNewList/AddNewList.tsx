import React, { useState } from 'react';

import { addDoc, collection } from 'firebase/firestore';

import { db } from '../../../../firebase';

interface Props {
  userEmail: string;
  fetchLists: () => Promise<void>;
}

export const AddNewList: React.FC<Props> = ({ userEmail, fetchLists }) => {
  const [newListName, setNewListName] = useState('');

  const addList = async () => {
    if (!newListName) {
      return;
    }

    await addDoc(collection(db, 'lists'), {
      name: newListName,
      members: { [userEmail]: 'admin' },
      createdAt: new Date(),
    });

    setNewListName('');
    fetchLists();
  };

  return (
    <div className='mb-4'>
      <input
        value={newListName}
        onChange={e => setNewListName(e.target.value)}
        placeholder='Нова назва списку'
        className='border p-2'
      />

      <button
        onClick={addList}
        className='bg-green-500 text-white px-4 py-2 rounded ml-2'
      >
        Додати список
      </button>
    </div>
  );
};
