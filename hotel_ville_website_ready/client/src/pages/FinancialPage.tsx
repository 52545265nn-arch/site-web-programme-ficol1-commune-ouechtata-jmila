import React from "react";
import { useRoute } from "wouter";
import projectsData from "../data/projects.json"; 
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const FinancialPage = () => {
  const [, params] = useRoute("/project/:id/financial");
  const projectId = params?.id;
  
  const project = projectsData.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="p-20 text-center font-sans text-slate-600">
        <h2 className="text-xl font-semibold">Projet non trouvé</h2>
        <p>Les données financières ne sont pas disponibles.</p>
      </div>
    );
  }

  const totalBudget = project.financeData.reduce((acc, curr) => acc + curr.budget, 0);
  const totalPaid = project.financeData.reduce((acc, curr) => acc + curr.paid, 0);
  const totalRemaining = totalBudget - totalPaid;

  return (
    <div className="p-8 max-w-6xl mx-auto font-sans bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="mb-8 border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-bold text-slate-900">
          Suivi Financier : {project.title}
        </h1>
        <p className="text-slate-500 mt-2">Analyse détaillée du budget et des paiements effectués</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 text-center">
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Budget Global</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{totalBudget.toLocaleString()} DT</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 text-center">
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Total Payé</p>
          <p className="text-2xl font-bold text-emerald-600 mt-1">{totalPaid.toLocaleString()} DT</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 text-center">
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Reste à Payer</p>
          <p className="text-2xl font-bold text-rose-500 mt-1">{totalRemaining.toLocaleString()} DT</p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 mb-8">
        <h2 className="text-lg font-semibold mb-8 text-slate-800">Visualisation Budgétaire</h2>
        <div style={{ width: '100%', height: 400 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={project.financeData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                cursor={{fill: '#f8fafc'}}
              />
              <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{paddingBottom: '20px'}} />
              <Bar dataKey="budget" fill="#1e3a8a" name="Budget" radius={[6, 6, 0, 0]} barSize={45} />
              <Bar dataKey="paid" fill="#10b981" name="Payé" radius={[6, 6, 0, 0]} barSize={45} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="p-5 text-sm font-semibold text-slate-600">Désignation</th>
              <th className="p-5 text-sm font-semibold text-slate-600 text-right">Budget (DT)</th>
              <th className="p-5 text-sm font-semibold text-slate-600 text-right">Payé (DT)</th>
              <th className="p-5 text-sm font-semibold text-slate-600 text-right">Statut</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {project.financeData.map((item, index) => (
              <tr key={index} className="hover:bg-slate-50 transition-colors">
                <td className="p-5 text-slate-700 font-medium">{item.name}</td>
                <td className="p-5 text-right font-mono text-slate-900">{item.budget.toLocaleString()}</td>
                <td className="p-5 text-right font-mono text-emerald-600">{item.paid.toLocaleString()}</td>
                <td className="p-5 text-right">
                  <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    item.paid >= item.budget 
                    ? 'bg-emerald-100 text-emerald-700' 
                    : 'bg-amber-100 text-amber-700'
                  }`}>
                    {item.paid >= item.budget ? 'Soldé' : 'En attente'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FinancialPage;