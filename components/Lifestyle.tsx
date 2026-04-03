import React, { useState } from 'react';
import { MOCK_EVENTS } from '../constants';
import { Calendar, MapPin, Ticket, Plane, Film, Music } from 'lucide-react';

const Lifestyle: React.FC = () => {
    const [filter, setFilter] = useState('All');

    const categories = [
        { name: 'All', icon: Ticket },
        { name: 'Flight', icon: Plane },
        { name: 'Movie', icon: Film },
        { name: 'Concert', icon: Music },
    ];

    const filteredEvents = filter === 'All' ? MOCK_EVENTS : MOCK_EVENTS.filter(e => e.category === filter);

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Lifestyle Hub</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Book flights, movies, and events instantly.</p>
                </div>
                
                <div className="flex bg-white dark:bg-slate-900 p-1 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
                    {categories.map(cat => {
                        const Icon = cat.icon;
                        return (
                            <button
                                key={cat.name}
                                onClick={() => setFilter(cat.name)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === cat.name ? 'bg-indigo-600 text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}`}
                            >
                                <Icon size={14} /> {cat.name}
                            </button>
                        )
                    })}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEvents.map(event => (
                    <div key={event.id} className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all group">
                        <div className={`h-40 ${event.image} relative flex items-center justify-center`}>
                             <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors"></div>
                             <span className="relative z-10 px-3 py-1 bg-white/20 backdrop-blur-md text-white rounded-full text-xs font-bold border border-white/30">
                                {event.category}
                             </span>
                        </div>
                        <div className="p-5">
                            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2 line-clamp-1">{event.title}</h3>
                            
                            <div className="space-y-2 mb-4">
                                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                                    <Calendar size={14} /> {event.date}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                                    <MapPin size={14} /> {event.location}
                                </div>
                            </div>

                            <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-800">
                                <span className="font-bold text-indigo-600 dark:text-indigo-400">₦{event.price.toLocaleString()}</span>
                                <button className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg text-sm font-bold hover:opacity-90 transition-opacity">
                                    Book Now
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Lifestyle;