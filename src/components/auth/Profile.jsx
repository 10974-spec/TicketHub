import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { formatDate } from '../../utils/format';
import { Mail, Calendar, Shield } from 'lucide-react';
import { USER_ROLES } from '../../utils/constants';

const Profile = () => {
  const { user } = useAuth();

const getRoleDisplay = (role) => {
  const roleConfig = USER_ROLES[role] || USER_ROLES.user;
  return roleConfig;
};

  const roleConfig = getRoleDisplay(user.role);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900">Profile Information</h3>
        <p className="text-sm text-gray-600">
          Your personal information and account details
        </p>
      </div>

      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h4 className="text-lg font-medium text-gray-900">Basic Information</h4>
        </div>
        <div className="p-6">
          <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-medium text-gray-500">Full Name</dt>
              <dd className="mt-1 text-sm text-gray-900">{user.name}</dd>
            </div>

            <div>
              <dt className="text-sm font-medium text-gray-500">Email Address</dt>
              <dd className="mt-1 text-sm text-gray-900 flex items-center">
                <Mail className="h-4 w-4 mr-2 text-gray-400" />
                {user.email}
              </dd>
            </div>

            {user.phone && (
              <div>
                <dt className="text-sm font-medium text-gray-500">Phone Number</dt>
                <dd className="mt-1 text-sm text-gray-900">{user.phone}</dd>
              </div>
            )}

            <div>
              <dt className="text-sm font-medium text-gray-500">Account Role</dt>
              <dd className="mt-1">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${roleConfig.color}`}>
                  <Shield className="h-3 w-3 mr-1" />
                  {roleConfig.label}
                </span>
              </dd>
            </div>

            <div>
              <dt className="text-sm font-medium text-gray-500">Member Since</dt>
              <dd className="mt-1 text-sm text-gray-900 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                {formatDate(user.createdAt)}
              </dd>
            </div>

            <div>
              <dt className="text-sm font-medium text-gray-500">Account Status</dt>
              <dd className="mt-1">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  user.isVerified
                    ? 'bg-green-100 text-green-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {user.isVerified ? 'Verified' : 'Pending Verification'}
                </span>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {user.role === 'creator' && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <Shield className="h-5 w-5 text-blue-400" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800">
                Event Organizer Account
              </h3>
              <div className="mt-2 text-sm text-blue-700">
                <p>
                  As an event organizer, you can create and manage events, view bookings,
                  and track your event performance through your dashboard.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {user.role === 'admin' && (
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <Shield className="h-5 w-5 text-purple-400" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-purple-800">
                Administrator Account
              </h3>
              <div className="mt-2 text-sm text-purple-700">
                <p>
                  You have full administrative access to manage users, events, and platform settings.
                  Visit the admin dashboard to manage the platform.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;