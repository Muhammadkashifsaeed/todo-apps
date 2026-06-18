import { FiCheckCircle, FiClock, FiList } from 'react-icons/fi';

export default function TaskStats({ total, completed, pending }) {
  return (
    <div className="grid grid-cols-3 gap-3 mb-6">
      <div className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-xl shadow-sm p-4 text-center">
        <FiList className="mx-auto mb-2 text-primary" size={20} />
        <p className="text-2xl font-bold text-text-light dark:text-text-dark">{total}</p>
        <p className="text-xs text-muted-light dark:text-muted-dark">Total</p>
      </div>
      <div className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-xl shadow-sm p-4 text-center">
        <FiCheckCircle className="mx-auto mb-2 text-success" size={20} />
        <p className="text-2xl font-bold text-text-light dark:text-text-dark">{completed}</p>
        <p className="text-xs text-muted-light dark:text-muted-dark">Completed</p>
      </div>
      <div className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-xl shadow-sm p-4 text-center">
        <FiClock className="mx-auto mb-2 text-warning" size={20} />
        <p className="text-2xl font-bold text-text-light dark:text-text-dark">{pending}</p>
        <p className="text-xs text-muted-light dark:text-muted-dark">Pending</p>
      </div>
    </div>
  );
}
