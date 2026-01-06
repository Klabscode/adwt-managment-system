import React, { useState } from 'react';
import { Eye, X } from 'lucide-react';

const UserManagement = () => {
  const [users, setUsers] = useState([
    { id: 1, name: 'Test User Alpha', email: 'alpha@test.com', role: 'Section Officer' },
    { id: 2, name: 'Test User Beta', email: 'beta@test.com', role: 'Police Inspector' },
    { id: 3, name: 'Test User Gamma', email: 'gamma@test.com', role: 'DADWO Officer' },
    { id: 4, name: 'Test User Delta', email: 'delta@test.com', role: 'Warden' },
    { id: 5, name: 'Test User Epsilon', email: 'epsilon@test.com', role: 'Section Officer' },
  ]);

  const [showAccessModal, setShowAccessModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // Available portals list
  const availablePortals = [
    { id: 'amudhasurabhi', name: 'Amudhasurabhi' },
    { id: 'dap', name: 'Development Action Plan (DAP) Portal' },
    { id: 'hmis', name: 'Hostel Management Information System (HMIS)' },
    { id: 'land', name: 'Land Acquisition Survey' },
    { id: 'lms', name: 'Legal Management System (LMS)' },
    { id: 'overseas', name: 'Overseas Scholarship Portal' },
    { id: 'poa', name: 'Prevention of Atrocities (PoA) Portal' },
    { id: 'pmo', name: 'Project Management Office (PMO)' },
    { id: 'tnssp', name: 'Tamil Nadu State Scholarship Portal (TNSSP)' },
    { id: 'viduthipaarvai', name: 'Viduthipaarvai' },
    { id: 'customizable-forms', name: 'Customizable Forms' } // NEW
  ];

  const [userPortalAccess, setUserPortalAccess] = useState({
    1: ['amudhasurabhi', 'dap', 'hmis'],
    2: ['lms', 'poa'],
    3: ['land', 'overseas', 'tnssp'],
    4: ['hmis', 'pmo'],
    5: ['dap', 'viduthipaarvai'],
  });

  const handleAccessClick = (user) => {
    setSelectedUser(user);
    setShowAccessModal(true);
  };

  const togglePortalAccess = (portalId) => {
    setUserPortalAccess(prev => {
      const currentAccess = prev[selectedUser.id] || [];
      const hasAccess = currentAccess.includes(portalId);
      
      return {
        ...prev,
        [selectedUser.id]: hasAccess
          ? currentAccess.filter(id => id !== portalId)
          : [...currentAccess, portalId]
      };
    });
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'Section Officer':
        return 'bg-blue-100 text-blue-700';
      case 'Police Inspector':
        return 'bg-purple-100 text-purple-700';
      case 'DADWO Officer':
        return 'bg-green-100 text-green-700';
      case 'Warden':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">User Management</h1>
          <p className="text-sm text-gray-600 mt-1">Manage users and their portal access</p>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{user.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-700">{user.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 text-xs font-semibold ${getRoleColor(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => handleAccessClick(user)}
                      className="px-4 py-2 bg-[#3d82c4] text-white text-sm font-medium hover:bg-[#2d6fad] transition-colors flex items-center gap-2"
                      title="Manage Access"
                    >
                      <Eye className="w-4 h-4" />
                      Manage Access
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Access Control Modal */}
      {showAccessModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-800">Manage Portal Access</h2>
                <p className="text-sm text-gray-600 mt-1">
                  {selectedUser.name} - {selectedUser.role}
                </p>
              </div>
              <button
                onClick={() => setShowAccessModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-3">
                {availablePortals.map((portal) => {
                  const hasAccess = (userPortalAccess[selectedUser.id] || []).includes(portal.id);
                  return (
                    <div
                      key={portal.id}
                      className="flex items-center justify-between p-4 border border-gray-200 hover:bg-gray-50 transition-colors"
                    >
                      <span className="text-sm font-medium text-gray-800">{portal.name}</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={hasAccess}
                          onChange={() => togglePortalAccess(portal.id)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#3d82c4] peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:h-5 after:w-5 after:transition-all peer-checked:bg-[#3d82c4]"></div>
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setShowAccessModal(false)}
                className="px-4 py-2 bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowAccessModal(false)}
                className="px-4 py-2 bg-[#3d82c4] text-white font-medium hover:bg-[#2d6fad] transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;