import { FixedSizeList as List } from 'react-window';
import { Card, CardContent } from '@/components/ui/card';
import { Task } from '@/hooks/useTasksData';

interface VirtualizedTaskListProps {
  tasks: Task[];
  onTaskClick: (task: Task) => void;
}

export function VirtualizedTaskList({ tasks, onTaskClick }: VirtualizedTaskListProps) {
  return (
    <List
      height={600}
      itemCount={tasks.length}
      itemSize={140}
      width="100%"
    >
      {({ index, style }) => (
        <div style={style} key={tasks[index].id}>
          <Card className="mb-2 cursor-pointer" onClick={() => onTaskClick(tasks[index])}>
            <CardContent className="p-4">
              <div className="font-bold text-lg">{tasks[index].name}</div>
              <div className="text-sm text-slate-500">{tasks[index].taskNumber}</div>
              <div className="text-xs text-slate-400">Priority: {tasks[index].priority}</div>
              <div className="text-xs text-slate-400">Status: {tasks[index].status}</div>
            </CardContent>
          </Card>
        </div>
      )}
    </List>
  );
} 