import React, { useState, useEffect } from 'react';
import { Task } from '../types';
import { taskService } from '../services/api';
import { X, Plus, Calendar, User, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

interface AvailableTasksModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTaskAssigned: (task: Task) => void;
}

const AvailableTasksModal: React.FC<AvailableTasksModalProps> = ({ 
  isOpen, 
  onClose, 
  onTaskAssigned 
}) => {
  const [availableTasks, setAvailableTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadAvailableTasks();
    }
  }, [isOpen]);

  const loadAvailableTasks = async () => {
    setLoading(true);
    try {
      const response = await taskService.getAvailableTasks();
      if (response.success) {
        setAvailableTasks(response.data);
      }
    } catch (error) {
      toast.error('Erreur lors du chargement des tâches disponibles');
    } finally {
      setLoading(false);
    }
  };

  const handleAssignTask = async (taskId: string) => {
    try {
      const response = await taskService.assignTaskToSelf(taskId);
      if (response.success) {
        toast.success('Tâche assignée avec succès !');
        onTaskAssigned(response.data);
        setAvailableTasks(prev => prev.filter(task => task._id !== taskId));
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erreur lors de l\'assignation');
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'haute': return 'bg-red-100 text-red-800 border-red-200';
      case 'moyenne': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'basse': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('fr-FR');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-4xl mx-4 max-h-[80vh] overflow-hidden">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Tâches Disponibles</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="h-6 w-6" />
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          </div>
        ) : availableTasks.length === 0 ? (
          <div className="text-center py-8">
            <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Aucune tâche disponible
            </h3>
            <p className="text-gray-500">
              Toutes les tâches vous sont déjà assignées ou il n'y a pas de nouvelles tâches.
            </p>
          </div>
        ) : (
          <div className="overflow-y-auto max-h-96">
            <div className="grid gap-4">
              {availableTasks.map(task => (
                <div key={task._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
                    <button
                      onClick={() => handleAssignTask(task._id)}
                      className="flex items-center px-3 py-1 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors text-sm"
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      M'assigner
                    </button>
                  </div>

                  {task.description && (
                    <p className="text-gray-600 mb-3 text-sm">{task.description}</p>
                  )}

                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                      Priorité {task.priority}
                    </span>
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
                      {task.status === 'enCours' ? 'En cours' : 'Terminé'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      {task.dueDate && (
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          <span>Échéance: {formatDate(task.dueDate)}</span>
                        </div>
                      )}
                      
                      {task.assignedTo.length > 0 && (
                        <div className="flex items-center">
                          <User className="h-4 w-4 mr-1" />
                          <span>{task.assignedTo.length} assigné(s)</span>
                        </div>
                      )}
                    </div>
                    
                    <span>Créé le {formatDate(task.createdAt)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-end pt-4 border-t">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};

export default AvailableTasksModal;