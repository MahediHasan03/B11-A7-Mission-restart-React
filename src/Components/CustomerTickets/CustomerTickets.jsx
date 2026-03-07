import React, { use, useState } from 'react';
import calender from '../../assets/calender.png';
import dot from '../../assets/dot.png';
import { toast } from 'react-toastify';

const CustomerTickets = ({ ticketPromise }) => {
    const ticketsData = use(ticketPromise);

    const [tasks, setTasks] = useState([]);
// handle task
    const handleAddToTask = (ticket) => {
        if (!tasks.find(t => t.id === ticket.id)) {
            setTasks([...tasks, ticket]);
        }
    };

    return (
        <div className='md:flex py-5 px-5 md:px-20 gap-6 bg-gray-50 min-h-screen'>
            <div className='w-full'>
                <h1 className='font-semibold text-2xl py-3 mb-4'>
                    Customer Tickets
                </h1>
                <div className='grid md:grid-cols-2 gap-4'>
                    {
                        ticketsData.map(ticket => (
                            <div
                                key={ticket.id}
                                onClick={() => handleAddToTask(ticket,toast("In Progress"))} // 3. Click event
                                className='cursor-pointer hover:scale-[1.02] '
                            >
                                <div className="shadow-md p-4 bg-white rounded-xl grid gap-3 border border-gray-100">
                                    <div className="flex justify-between items-center">
                                        <h2 className="font-bold text-lg">{ticket.title}</h2>
                                        <div className={`badge flex items-center gap-1 px-3 py-1 rounded-full text-sm ${ticket.status === 'Open' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                            <img className='w-3 h-3' src={dot} alt="" />
                                            {ticket.status}
                                        </div>
                                    </div>
                                    <div>
                                        <p className='text-gray-500 text-sm line-clamp-2'>{ticket.description}</p>
                                    </div>
                                    <div className='flex justify-between items-center mt-2 text-xs font-medium'>
                                        <div className='flex gap-2 '>
                                            <span className='text-gray-400'>#{ticket.id}</span>
                                            <span className={ticket.priority === 'HIGH PRIORITY' ? 'text-red-500' : 'text-amber-500'}>
                                                {ticket.priority}
                                            </span>
                                        </div>
                                        <div className='flex gap-4 items-center text-gray-500'>
                                            <p>{ticket.customer}</p>
                                            <p className='flex items-center gap-1'>
                                                <img className='w-4 h-4' src={calender} alt="Cln" />
                                                {ticket.createdAt}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                </div>
            </div>

            {/*Task Status & Resolved Tasks */}
            <div className='w-1/3 min-w-75'>
                <h1 className='font-semibold text-xl py-3'>Task Status</h1>
                <div className='flex flex-col gap-4'>
                    {tasks.length === 0 ? (
                        <p className='text-gray-400 italic'>Click a ticket to start a task...</p>
                    )
                      :
                        (
                            tasks.map(task => (
                                <div key={task.id} className='w-full rounded-xl p-4 bg-white shadow-sm border border-gray-100'>
                                    <h3 className='font-bold mb-3'>{task.title}</h3>
                                    <button onClick={()=>toast("Complete")} className='w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors'>
                                        Complete
                                    </button>
                                </div>
                            ))
                        )}
                </div>

                <div className='mt-10'>
                    <h1 className='font-semibold text-xl py-3'>Resolved Task</h1>
                    <p className='text-gray-400'>No resolved tasks yet.</p>
                </div>
            </div>
        </div>
    );
};

export default CustomerTickets;