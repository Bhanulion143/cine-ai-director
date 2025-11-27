import { Card } from "@/components/ui/card";
import { Video } from "lucide-react";

interface ShotListProps {
  shots: string[];
}

const ShotList = ({ shots }: ShotListProps) => {
  return (
    <Card className="p-6 bg-card border-border shadow-glow animate-in fade-in slide-in-from-bottom-4 duration-700">
      <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
        <Video className="w-5 h-5 text-primary" />
        Camera Shot List
      </h3>
      
      <div className="space-y-3">
        {shots.map((shot, idx) => (
          <div
            key={idx}
            className="p-4 bg-secondary border border-border rounded-lg hover:border-primary/50 transition-colors duration-200"
            style={{
              animationDelay: `${idx * 50}ms`,
              animation: 'fadeIn 0.3s ease-out forwards',
              opacity: 0
            }}
          >
            <p className="text-foreground leading-relaxed">{shot}</p>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </Card>
  );
};

export default ShotList;
