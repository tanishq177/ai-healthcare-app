import React, { useState } from 'react';
import { Mic, Activity, AlertCircle, Info, Stethoscope, ChevronRight, Send, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SymptomChecker() {
  const [symptoms, setSymptoms] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<any>(null);

  const handleAnalyze = () => {
    if (!symptoms.trim()) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setResults({
        urgency: 'Medium',
        predictions: [
          { condition: 'Viral Pharyngitis', probability: 78, desc: 'Inflammation of your pharynx (throat) likely caused by a virus.' },
          { condition: 'Common Cold', probability: 45, desc: 'A mild viral infection in the upper respiratory tract.' }
        ]
      });
    }, 2500);
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'High': return 'text-red-600 bg-red-50 border-red-200';
      case 'Medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default: return 'text-green-600 bg-green-50 border-green-200';
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-8 animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-4 mb-8">
        <div className="p-4 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-2xl shadow-lg ring-4 ring-blue-50">
          <Activity className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">AI Health Assessment</h2>
          <p className="text-base text-gray-500 mt-1 font-medium">Describe your symptoms in your own words for an instant evaluation.</p>
        </div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="bg-yellow-50/80 border border-yellow-200 p-5 mb-8 rounded-2xl flex items-start space-x-3 shadow-sm"
      >
        <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
        <p className="text-sm text-yellow-800 font-medium leading-relaxed">
          <span className="font-bold">Medical Disclaimer:</span> This AI tool provides general guidance, not a medical diagnosis. In case of an emergency or severe symptoms, please dial your local emergency number or visit an ER immediately.
        </p>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}
        className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 p-1 relative overflow-hidden group"
      >
        <textarea 
          className="w-full p-6 border-none focus:ring-0 text-gray-800 bg-transparent resize-none outline-none text-lg leading-relaxed placeholder:text-gray-300 transition-all font-medium"
          rows={5}
          disabled={isAnalyzing}
          placeholder="E.g., I've been feeling extremely dizzy since morning, and I have a sharp pain in the back of my head..."
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
        />
        
        <div className="p-4 flex justify-between items-center bg-gray-50/50 rounded-b-2xl border-t border-gray-50">
          <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 px-4 py-2 rounded-xl transition-colors font-medium hover:bg-white hover:shadow-sm" title="Use Voice Input">
             <Mic className="w-5 h-5" />
             <span className="text-sm md:inline">Voice Input</span>
          </button>
          
          <button 
            disabled={!symptoms.trim() || isAnalyzing}
            onClick={handleAnalyze}
            className={(!symptoms.trim() || isAnalyzing ? 'bg-gray-200 text-gray-400' : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-indigo-200 hover:shadow-lg hover:-translate-y-0.5 max-active:translate-y-0') + " flex items-center space-x-2 px-6 py-3 rounded-xl transition-all shadow-md font-semibold"}
          >
            {isAnalyzing ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <span>Evaluate Symptoms</span>
                <Send className="w-4 h-4 ml-1" />
              </>
            )}
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {results && !isAnalyzing && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="mt-10"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold flex items-center text-gray-800">
                <CheckCircle2 className="w-6 h-6 text-green-500 mr-2" />
                Assessment Results
              </h3>
              <div className={"px-4 py-1.5 rounded-full flex items-center font-bold text-sm border " + getUrgencyColor(results.urgency)}>
                Urgency Level: {results.urgency}
              </div>
            </div>

            <div className="space-y-4">
              {results.predictions.map((pred: any, i: number) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-100 hover:shadow-md transition-all group cursor-default">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{pred.condition}</h4>
                    <div className="flex items-center bg-gray-50 px-3 py-1 rounded-lg">
                      <div className="w-24 h-2 bg-gray-200 rounded-full mr-3 overflow-hidden">
                         <motion.div 
                            initial={{ width: 0 }} animate={{ width: pred.probability + '%' }} transition={{ duration: 1, ease: 'easeOut' }}
                            className={"h-full rounded-full " + (pred.probability > 70 ? 'bg-indigo-500' : 'bg-blue-400')} 
                          />
                      </div>
                      <span className="text-sm font-bold text-gray-700">{pred.probability}% Match</span>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm">{pred.desc}</p>
                  
                  <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center text-sm font-medium">
                     <span className="text-blue-600 flex items-center cursor-pointer hover:underline">
                        <Info className="w-4 h-4 mr-1" /> Understand why
                     </span>
                     <span className="text-indigo-600 flex items-center cursor-pointer hover:underline">
                        <Stethoscope className="w-4 h-4 mr-1" /> Action plan <ChevronRight className="w-4 h-4" />
                     </span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 flex justify-center">
               <button onClick={() => {setResults(null); setSymptoms('');}} className="text-gray-400 hover:text-gray-600 font-medium text-sm transition-colors">Start New Assessment</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
