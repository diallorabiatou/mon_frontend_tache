import React, { useState, useEffect } from 'react';
import { Task, User, TaskFormData } from '../types';
import { taskService, userService } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import Layout from '../components/Layout';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import AvailableTasksModal from '../components/AvailableTasksModal';
import { Plus, Search, Filter, CheckCircle, Clock, AlertCircle, User as UserIcon, UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';

const MemberDashboard: React.FC = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAvailableTasksModalOpen, setIsAvailableTasksModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'enCours' | 'Termine'>('all');
  const [filterPriority, setFilterPriority] = useState<'all' | 'haute' | 'moyenne' | 'basse'>('all');


  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [tasksResponse, usersResponse] = await Promise.all([
        taskService.getTasks(),
        userService.getUsers()
      ]);
      
      if (tasksResponse.success) {
        setTasks(tasksResponse.data);
      }
      if (usersResponse.success) {
        setUsers(usersResponse.data);
      }
    } catch (error) {
      toast.error('Erreur lors du chargement des données');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (data: TaskFormData) => {
    try {
      const response = await taskService.createTask(data);
      if (response.success) {
        setTasks(prev => [response.data, ...prev]);
        setIsModalOpen(false);
        toast.success('Tâche créée avec succès');
      }
    } catch (error) {
      toast.error('Erreur lors de la création de la tâche');
    }
  };

  const handleUpdateTask = async (data: TaskFormData) => {
    if (!editingTask) return;
    
    try {
      const response = await taskService.updateTask(editingTask._id, data);
      if (response.success) {
        setTasks(prev => prev.map(task => 
          task._id === editingTask._id ? response.data : task
        ));
        setIsModalOpen(false);
        setEditingTask(null);
        toast.success('Tâche modifiée avec succès');
      }
    } catch (error) {
      toast.error('Erreur lors de la modification de la tâche');
    }
  };

  const handleDeleteTask = async (id: string) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) return;
    
    try {
      await taskService.deleteTask(id);
      setTasks(prev => prev.filter(task => task._id !== id));
      toast.success('Tâche supprimée avec succès');
    } catch (error) {
      toast.error('Erreur lors de la suppression de la tâche');
    }
  };

  const handleStatusChange = async (id: string, status: 'enCours' | 'Termine') => {
    try {
      const response = await taskService.updateTask(id, { status });
      if (response.success) {
        setTasks(prev => prev.map(task => 
          task._id === id ? { ...task, status } : task
        ));
        toast.success('Statut mis à jour');
      }
    } catch (error) {
      toast.error('Erreur lors de la mise à jour du statut');
    }
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const openCreateModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  // Les membres ne voient que leurs tâches assignées (déjà filtré par le backend)
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || task.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const myTasks = tasks; // Toutes les tâches sont déjà les miennes

  const stats = {
    total: tasks.length,
    myTasks: myTasks.length,
    myInProgress: myTasks.filter(t => t.status === 'enCours').length,
    myCompleted: myTasks.filter(t => t.status === 'Termine').length,
    myHighPriority: myTasks.filter(t => t.priority === 'haute').length,
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Member Header */}
      <div className="bg-gradient-to-r from-green-600 to-teal-700 rounded-lg p-6 mb-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center mb-2">
              <UserIcon className="h-6 w-6 mr-2" />
              <h1 className="text-2xl font-bold">Mon Espace de Travail</h1>
            </div>
            <p className="text-green-100">
              Bienvenue {user?.name}, gérez vos tâches efficacement
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{stats.myTasks}</div>
            <div className="text-green-200">Mes tâches</div>
          </div>
        </div>
      </div>

      {/* Member Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Mes Tâches</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.myTasks}</p>
              <p className="text-xs text-blue-600">Assignées à moi</p>
            </div>
            <CheckCircle className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">En Cours</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.myInProgress}</p>
              <p className="text-xs text-orange-600">À terminer</p>
            </div>
            <Clock className="h-8 w-8 text-orange-600" />
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Terminées</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.myCompleted}</p>
              <p className="text-xs text-green-600">Complétées</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Priorité Haute</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.myHighPriority}</p>
              <p className="text-xs text-red-600">Urgentes</p>
            </div>
            <AlertCircle className="h-8 w-8 text-red-600" />
          </div>
        </div>
      </div>

      {/* Actions et Recherche */}
      <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Mes Tâches Assignées</h2>
          <div className="flex space-x-3">
            <button
              onClick={() => setIsAvailableTasksModalOpen(true)}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              <UserPlus className="h-4 w-4 mr-2" />
              M'assigner une tâche
            </button>
            <button
              onClick={openCreateModal}
              className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
            >
              <Plus className="h-4 w-4 mr-2" />
              Créer une tâche
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher des tâches..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">Tous les statuts</option>
              <option value="enCours">En cours</option>
              <option value="Termine">Terminé</option>
            </select>
            
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value as any)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">Toutes les priorités</option>
              <option value="haute">Haute</option>
              <option value="moyenne">Moyenne</option>
              <option value="basse">Basse</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tasks Grid */}
      {filteredTasks.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Filter className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune tâche trouvée</h3>
          <p className="text-gray-500">
            {tasks.length === 0 
              ? "Aucune tâche ne vous est assignée. Utilisez le bouton 'M'assigner une tâche' pour en choisir une."
              : "Essayez de modifier vos filtres de recherche"
            }
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTasks.map(task => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={openEditModal}
              onDelete={handleDeleteTask}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}

      {/* Task Modal */}
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTask(null);
        }}
        onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
        task={editingTask}
        users={users}
      />
      
      {/* Available Tasks Modal */}
      <AvailableTasksModal
        isOpen={isAvailableTasksModalOpen}
        onClose={() => setIsAvailableTasksModalOpen(false)}
        onTaskAssigned={(task) => {
          setTasks(prev => [task, ...prev]);
          setIsAvailableTasksModalOpen(false);
        }}
      />
    </Layout>
  );
};

export default MemberDashboard;