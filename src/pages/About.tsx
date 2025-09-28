import React from 'react';
import Layout from '../components/Layout';
import { CheckSquare, Users, Shield, Zap, Heart, Github, Mail } from 'lucide-react';

const About: React.FC = () => {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <CheckSquare className="h-16 w-16 text-primary-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            À Propos de Gestion des Tâches
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Une solution moderne et intuitive pour organiser, suivre et gérer vos tâches 
            en équipe avec efficacité et simplicité.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="text-center p-6 bg-white rounded-lg shadow-sm border">
            <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Collaboration</h3>
            <p className="text-gray-600">
              Assignez des tâches à plusieurs utilisateurs et travaillez ensemble efficacement.
            </p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-lg shadow-sm border">
            <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Sécurisé</h3>
            <p className="text-gray-600">
              Authentification JWT sécurisée et gestion des rôles pour protéger vos données.
            </p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-lg shadow-sm border">
            <Zap className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Performant</h3>
            <p className="text-gray-600">
              Interface rapide et responsive construite avec React et Tailwind CSS.
            </p>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="bg-white rounded-lg shadow-sm border p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Technologies Utilisées
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Frontend</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• React 18 avec TypeScript</li>
                <li>• Tailwind CSS pour le design</li>
                <li>• React Router pour la navigation</li>
                <li>• Axios pour les requêtes HTTP</li>
                <li>• Lucide React pour les icônes</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Backend</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Node.js avec Express</li>
                <li>• MongoDB avec Mongoose</li>
                <li>• JWT pour l'authentification</li>
                <li>• bcryptjs pour la sécurité</li>
                <li>• CORS pour les requêtes cross-origin</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg p-8 mb-12">
          <div className="text-center">
            <Heart className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Développé avec Passion
            </h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Cette application a été conçue pour simplifier la gestion des tâches en équipe. 
              Chaque fonctionnalité a été pensée pour améliorer votre productivité et 
              faciliter la collaboration.
            </p>
            
            <div className="flex justify-center space-x-4">
              <a 
                href="mailto:contact@example.com" 
                className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
              >
                <Mail className="h-4 w-4 mr-2" />
                Contact
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
              >
                <Github className="h-4 w-4 mr-2" />
                GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Version Info */}
        <div className="text-center text-gray-500 text-sm">
          <p>Version 1.0.0 • Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>
        </div>
      </div>
    </Layout>
  );
};

export default About;