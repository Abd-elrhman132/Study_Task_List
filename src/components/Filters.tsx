import type { FilterType } from '../types';

interface FiltersProps {
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
  totalCount: number;
  doneCount: number;
}

const Filters = ({ filter, setFilter, totalCount, doneCount }: FiltersProps) => {
  return (
    <div className="filters">
      <button 
        className={filter === 'all' ? 'active' : ''}
        onClick={() => setFilter('all')}
      >
        All ({totalCount})
      </button>
      <button 
        className={filter === 'done' ? 'active' : ''}
        onClick={() => setFilter('done')}
      >
        Done ({doneCount})
      </button>
      <button 
        className={filter === 'notdone' ? 'active' : ''}
        onClick={() => setFilter('notdone')}
      >
        Not Done ({totalCount - doneCount})
      </button>
    </div>
  );
};

export default Filters;
