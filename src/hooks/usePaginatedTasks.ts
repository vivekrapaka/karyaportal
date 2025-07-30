import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchTasksPaginated } from '@/services/apiClient';

export const usePaginatedTasks = (search: string, priority: string, sort: string) =>
  useInfiniteQuery({
    queryKey: ['tasks', search, priority, sort],
    queryFn: ({ pageParam = 1 }) =>
      fetchTasksPaginated({ page: pageParam, pageSize: 50, search, priority, sort }),
    getNextPageParam: (lastPage, allPages) => {
      const loaded = allPages.flatMap(p => p.tasks).length;
      return loaded < lastPage.totalCount ? allPages.length + 1 : undefined;
    },
  }); 