import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Zap, Heart, MapPin } from "lucide-react";

interface SceneData {
  characters: string[];
  actions: string[];
  emotions: string[];
  setting: string;
}

interface SceneAnalysisProps {
  data: SceneData;
}

const SceneAnalysis = ({ data }: SceneAnalysisProps) => {
  return (
    <Card className="p-6 bg-card border-border shadow-glow animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
        <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
        Scene Analysis
      </h3>
      
      <div className="space-y-4">
        {/* Characters */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Characters</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.characters.map((char, idx) => (
              <Badge key={idx} variant="secondary" className="bg-secondary text-secondary-foreground">
                {char}
              </Badge>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Actions</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.actions.map((action, idx) => (
              <Badge key={idx} variant="outline" className="border-border text-foreground">
                {action}
              </Badge>
            ))}
          </div>
        </div>

        {/* Emotions */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Heart className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Emotions</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.emotions.map((emotion, idx) => (
              <Badge key={idx} className="bg-gradient-gold text-primary-foreground">
                {emotion}
              </Badge>
            ))}
          </div>
        </div>

        {/* Setting */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Setting</span>
          </div>
          <p className="text-foreground font-medium">{data.setting}</p>
        </div>
      </div>
    </Card>
  );
};

export default SceneAnalysis;
