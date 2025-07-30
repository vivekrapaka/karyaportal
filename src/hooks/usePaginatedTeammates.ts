import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchTeammatesPaginated } from '@/services/apiClient';

export const usePaginatedTeammates = (search: string) =>
  useInfiniteQuery({
    queryKey: ['teammates', search],
    queryFn: ({ pageParam = 1 }) =>
      fetchTeammatesPaginated({ page: pageParam, pageSize: 50, search }),
    getNextPageParam: (lastPage, allPages) => {
      const loaded = allPages.flatMap(p => p.teammates).length;
      return loaded < lastPage.totalCount ? allPages.length + 1 : undefined;
    },
  }); 