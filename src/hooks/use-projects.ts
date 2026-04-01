'use client';

import { useState, useEffect, useCallback } from 'react';

interface Project {
  id: string;
  name: string;
  description: string | null;
  status: 'active' | 'completed' | 'archived';
  createdAt: Date;
  updatedAt: Date;
}

interface UseProjectsOptions {
  initialPage?: number;
  initialLimit?: number;
  autoFetch?: boolean;
}

interface UseProjectsReturn {
  projects: Project[];
  loading: boolean;
  error: string | null;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  fetchProjects: (page?: number, limit?: number) => Promise<void>;
  getProject: (id: string) => Promise<Project | null>;
  createProject: (data: Partial<Project>) => Promise<Project | null>;
  updateProject: (id: string, data: Partial<Project>) => Promise<Project | null>;
  deleteProject: (id: string) => Promise<boolean>;
  setPage: (page: number) => void;
  setLimit: (limit: number) => void;
  refresh: () => Promise<void>;
}

export function useProjects(options: UseProjectsOptions = {}): UseProjectsReturn {
  const { initialPage = 1, initialLimit = 10, autoFetch = true } = options;
  
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);

  const totalPages = Math.ceil(total / limit);

  // Fetch projects from API
  const fetchProjects = useCallback(async (pageNum?: number, limitNum?: number) => {
    const currentPage = pageNum ?? page;
    const currentLimit = limitNum ?? limit;
    
    setLoading(true);
    setError(null);
    
    try {
      const res = await fetch(`/api/projects?page=${currentPage}&limit=${currentLimit}`);
      
      if (!res.ok) {
        throw new Error('Failed to fetch projects');
      }
      
      const data = await res.json();
      setProjects(data.projects || []);
      setTotal(data.total || 0);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error fetching projects:', err);
    } finally {
      setLoading(false);
    }
  }, [page, limit]);

  // Get single project
  const getProject = useCallback(async (id: string): Promise<Project | null> => {
    try {
      const res = await fetch(`/api/projects/${id}`);
      
      if (!res.ok) {
        throw new Error('Failed to fetch project');
      }
      
      const data = await res.json();
      return data.project;
    } catch (err) {
      console.error('Error fetching project:', err);
      return null;
    }
  }, []);

  // Create new project
  const createProject = useCallback(async (data: Partial<Project>): Promise<Project | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        throw new Error('Failed to create project');
      }
      
      const result = await res.json();
      await fetchProjects();
      return result.project;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create project');
      console.error('Error creating project:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, [fetchProjects]);

  // Update project
  const updateProject = useCallback(async (id: string, data: Partial<Project>): Promise<Project | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        throw new Error('Failed to update project');
      }
      
      const result = await res.json();
      await fetchProjects();
      return result.project;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update project');
      console.error('Error updating project:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, [fetchProjects]);

  // Delete project
  const deleteProject = useCallback(async (id: string): Promise<boolean> => {
    setLoading(true);
    setError(null);
    
    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: 'DELETE',
      });
      
      if (!res.ok) {
        throw new Error('Failed to delete project');
      }
      
      await fetchProjects();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete project');
      console.error('Error deleting project:', err);
      return false;
    } finally {
      setLoading(false);
    }
  }, [fetchProjects]);

  // Refresh projects
  const refresh = useCallback(async () => {
    await fetchProjects();
  }, [fetchProjects]);

  // Auto-fetch on mount
  useEffect(() => {
    if (autoFetch) {
      fetchProjects();
    }
  }, [autoFetch, fetchProjects]);

  // Fetch when page or limit changes
  useEffect(() => {
    if (autoFetch) {
      fetchProjects();
    }
  }, [page, limit, autoFetch, fetchProjects]);

  return {
    projects,
    loading,
    error,
    total,
    page,
    limit,
    totalPages,
    fetchProjects,
    getProject,
    createProject,
    updateProject,
    deleteProject,
    setPage,
    setLimit,
    refresh,
  };
}