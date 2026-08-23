import { ShieldAlert, Users } from 'lucide-react';

export default function LoginScreen({ onSelectRole }) {
  return (
    <div className="flex flex-col h-full bg-gray-50 items-center justify-center p-6 pb-20">
      <div className="w-full max-w-sm space-y-8">
        
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-gray-800">Welcome</h2>
          <p className="text-gray-500">Please select your role to continue.</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => onSelectRole('official')}
            className="w-full bg-white hover:bg-blue-50 border-2 border-gray-200 hover:border-blue-300 rounded-2xl p-6 transition-all shadow-sm hover:shadow-md flex flex-col items-center justify-center gap-4 group"
          >
            <div className="bg-blue-100 text-blue-600 p-4 rounded-full group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <ShieldAlert size={36} />
            </div>
            <span className="text-lg font-bold text-gray-700 group-hover:text-blue-700">Login as Govt. Official</span>
          </button>

          <button
            onClick={() => onSelectRole('citizen')}
            className="w-full bg-white hover:bg-green-50 border-2 border-gray-200 hover:border-green-300 rounded-2xl p-6 transition-all shadow-sm hover:shadow-md flex flex-col items-center justify-center gap-4 group"
          >
            <div className="bg-green-100 text-green-600 p-4 rounded-full group-hover:bg-green-600 group-hover:text-white transition-colors">
              <Users size={36} />
            </div>
            <span className="text-lg font-bold text-gray-700 group-hover:text-green-700">Login as Citizen</span>
          </button>
        </div>

      </div>
    </div>
  );
}
