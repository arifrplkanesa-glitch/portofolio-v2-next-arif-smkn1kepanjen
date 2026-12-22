export default function SkillCard({ nama, level }) {
  return (
    <div className="p-4 rounded-xl border border-slate-200 bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-shadow">
      <p className="font-semibold text-slate-800 text-sm">{nama}</p>
      <p className="text-xs text-slate-500 mt-1">Level: {level}</p>
    </div>
  );
}