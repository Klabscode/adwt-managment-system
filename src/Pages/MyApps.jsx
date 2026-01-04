import React, { useState, useEffect } from 'react';
import { 
  Milk, 
  Database, 
  Home, 
  MapPin, 
  Scale, 
  GraduationCap, 
  ShieldAlert, 
  Briefcase, 
  Zap 
} from 'lucide-react';

const MyApps = () => {
  const [userRole, setUserRole] = useState('');

  useEffect(() => {
    setUserRole(localStorage.getItem('userRole') || '');
  }, []);

  const allApps = [
    { 
      id: 'amudhasurabhi', 
      name: 'Amudhasurabhi', 
      icon: Milk,
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      borderColor: 'border-blue-200',
      roles: ['superadmin', 'sectionhead']
    },
    { 
      id: 'dap', 
      name: 'Development Action Plan (DAP) Portal', 
      icon: Database,
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
      borderColor: 'border-purple-200',
      roles: ['superadmin', 'sectionhead', 'districtuser']
    },
    { 
      id: 'hmis', 
      name: 'Hostel Management Information System (HMIS)', 
      icon: Home,
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
      borderColor: 'border-green-200',
      roles: ['superadmin', 'sectionhead']
    },
    { 
      id: 'land', 
      name: 'Land Acquisition Survey', 
      icon: MapPin,
      bgColor: 'bg-yellow-50',
      iconColor: 'text-yellow-600',
      borderColor: 'border-yellow-200',
      roles: ['superadmin', 'districtuser']
    },
    { 
      id: 'lms', 
      name: 'Legal Management System (LMS)', 
      icon: Scale,
      bgColor: 'bg-pink-50',
      iconColor: 'text-pink-600',
      borderColor: 'border-pink-200',
      roles: ['superadmin', 'sectionhead']
    },
    { 
      id: 'overseas', 
      name: 'Overseas Scholarship Portal', 
      icon: GraduationCap,
      bgColor: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
      borderColor: 'border-indigo-200',
      roles: ['superadmin', 'districtuser']
    },
    { 
      id: 'poa', 
      name: 'Prevention of Atrocities (PoA) Portal', 
      icon: ShieldAlert,
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600',
      borderColor: 'border-red-200',
      roles: ['superadmin']
    },
    { 
      id: 'pmo', 
      name: 'Project Management Office (PMO)', 
      icon: Briefcase,
      bgColor: 'bg-teal-50',
      iconColor: 'text-teal-600',
      borderColor: 'border-teal-200',
      roles: ['superadmin', 'districtuser']
    },
    { 
      id: 'tnssp', 
      name: 'Tamil Nadu State Scholarship Portal (TNSSP)', 
      icon: GraduationCap,
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
      borderColor: 'border-orange-200',
      roles: ['superadmin']
    },
    { 
      id: 'viduthipaarvai', 
      name: 'Viduthipaarvai', 
      icon: Zap,
      bgColor: 'bg-cyan-50',
      iconColor: 'text-cyan-600',
      borderColor: 'border-cyan-200',
      roles: ['superadmin']
    }
  ];

  // Filter apps based on user role
  const apps = allApps.filter(app => app.roles.includes(userRole));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">My Apps</h1>
        <p className="text-sm text-gray-600 mt-1">Access your portal applications</p>
      </div>

      {/* Apps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {apps.map((app) => {
          const Icon = app.icon;
          return (
            <div
              key={app.id}
              className={`${app.bgColor} border ${app.borderColor} p-6 hover:shadow-lg transition-all cursor-pointer group`}
            >
              <div className={`w-12 h-12 ${app.bgColor} border ${app.borderColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className={`w-6 h-6 ${app.iconColor}`} />
              </div>
              <h3 className="text-base font-semibold text-gray-800 mb-2">{app.name}</h3>
              <p className="text-xs text-gray-600">Click to access portal</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyApps;