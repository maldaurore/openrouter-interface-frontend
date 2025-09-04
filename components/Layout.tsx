import { Chat } from '@/types';
import React, { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';

const Layout: React.FC = () => {
  const navigate = useNavigate();
  const [ loading, setLoading ] = useState(true);
  const [ chats, setChats ] = useState<Chat[]>([]);

  const baseUrl = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    // Obtener chats
    setLoading(true);
    const getUserChats = async () => {
      const response = await fetch(`${baseUrl}/chats/user-chats`);
  
      if (!response.ok) {
        console.error(`Error ${response.status}: ${response.statusText}`);
      }

      const json = await response.json();
  
      setChats(json.chats);
    }

    setLoading(false);
    getUserChats();
  }, []);

  const handleNewChatCreated = (chat: Chat) => {
    setChats(prevChats => [chat, ...prevChats]);
    const newPath = `/chats/${chat._id}`;
    navigate(newPath, { replace: true })
  }

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 border-solid mx-auto"></div>
        <p className="mt-4 text-gray-700 font-semibold">Cargando...</p>
      </div>
    </div>
  );

  return (
    <div className="flex h-full bg-slate-100 dark:bg-slate-900">
      {/* Sidebar */}
      <aside className="w-64 flex flex-col bg-white dark:bg-slate-800 border-r border-slate-300 dark:border-slate-700 p-4 h-full">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Chats</h2>

        <button
          onClick={() => navigate('/chats/new-chat')}
          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md transition"
        >
          + Nuevo chat
        </button>

        <h3 className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">Chats anteriores</h3>
        <div className="flex-1 min-h-0 overflow-y-auto">
          {chats.length === 0 && (
            <p className="text-sm text-slate-500 dark:text-slate-400">No tienes chats anteriores.</p>
          )}
          <ul className="space-y-2">
            {chats.map((chat) => (
              <li key={chat._id}>
                <button
                  onClick={() => navigate(`/chats/${chat._id}`)}
                  className="w-full text-left px-3 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 rounded-md text-sm text-slate-900 dark:text-white"
                >
                  {chat.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

      </aside>

      <main className="flex-1 p-4">
        <Outlet context={{ handleNewChatCreated }} />
      </main>
    </div>
  );
};

export default Layout;
