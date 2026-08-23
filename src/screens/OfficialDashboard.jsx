import { useState } from 'react';
import { MapPin, Clock, CheckCircle } from 'lucide-react';

const INITIAL_REPORTS = [
  {
    id: 1,
    location: 'Connaught Place, New Delhi',
    severity: 'red',
    severityLabel: 'Very Dangerous',
    timeAgo: '2 hours ago',
    image: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=400',
    status: 'pending'
  },
  {
    id: 2,
    location: 'Hauz Khas Village Road',
    severity: 'yellow',
    severityLabel: 'Okaish',
    timeAgo: '5 hours ago',
    image: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=400',
    status: 'pending'
  },
  {
    id: 3,
    location: 'Vasant Kunj Marg',
    severity: 'green',
    severityLabel: 'Not Serious',
    timeAgo: '1 day ago',
    image: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=400',
    status: 'pending'
  }
];

export default function OfficialDashboard() {
  const [reports, setReports] = useState(INITIAL_REPORTS);

  const handleSolve = (id) => {
    setReports(prev => prev.map(report => 
      report.id === id ? { ...report, status: 'solved' } : report
    ));
  };

  const pendingReports = reports.filter(r => r.status === 'pending');
  const solvedReports = reports.filter(r => r.status === 'solved');

  return (
    <div className="flex flex-col h-full bg-gray-50 overflow-y-auto p-4 md:p-6">
      <div className="max-w-md w-full mx-auto space-y-6">
        
        <div>
          <h2 className="text-xl font-bold text-gray-800">Official Dashboard</h2>
          <p className="text-sm text-gray-500">Manage reported bad roads from citizens.</p>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider">
            Pending Action ({pendingReports.length})
          </h3>
          
          {pendingReports.length === 0 ? (
            <div className="bg-white p-6 rounded-xl border border-gray-100 text-center text-gray-500">
              No pending reports. Great job!
            </div>
          ) : (
            pendingReports.map(report => (
              <div key={report.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <img src={report.image} alt="Bad Road" className="w-full h-40 object-cover" />
                <div className="p-4 space-y-3">
                  
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center text-sm font-medium text-gray-800 gap-1.5 mb-1">
                        <MapPin size={16} className="text-gray-400" />
                        {report.location}
                      </div>
                      <div className="flex items-center text-xs text-gray-500 gap-1.5">
                        <Clock size={14} />
                        {report.timeAgo}
                      </div>
                    </div>
                    
                    <span 
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full text-white ${
                        report.severity === 'red' ? 'bg-red-500' : 
                        report.severity === 'yellow' ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                    >
                      {report.severityLabel}
                    </span>
                  </div>

                  <button
                    onClick={() => handleSolve(report.id)}
                    className="w-full py-2.5 bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white rounded-lg font-medium text-sm transition-colors flex justify-center items-center gap-2"
                  >
                    <CheckCircle size={18} />
                    Mark as Solved
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {solvedReports.length > 0 && (
          <div className="space-y-4 mt-8 opacity-75">
            <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider">
              Recently Solved ({solvedReports.length})
            </h3>
            
            {solvedReports.map(report => (
              <div key={report.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex items-center p-3 gap-3">
                <img src={report.image} alt="Bad Road" className="w-16 h-16 rounded-lg object-cover" />
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-800 truncate">{report.location}</div>
                  <div className="text-xs text-green-600 font-medium flex items-center gap-1 mt-1">
                    <CheckCircle size={14} /> Solved
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
