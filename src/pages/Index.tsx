import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Film, Sparkles, Camera } from "lucide-react";
import { toast } from "sonner";
import SceneAnalysis from "@/components/SceneAnalysis";
import ShotList from "@/components/ShotList";

interface SceneData {
  characters: string[];
  actions: string[];
  emotions: string[];
  setting: string;
}

const Index = () => {
  const [sceneText, setSceneText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [sceneData, setSceneData] = useState<SceneData | null>(null);
  const [shotList, setShotList] = useState<string[]>([]);

  const handleAnalyze = async () => {
    if (!sceneText.trim()) {
      toast.error("Please enter a scene description");
      return;
    }

    setIsAnalyzing(true);
    try {
      // TODO: Call Lovable AI edge function here
      // For now, showing demo data
      toast.info("AI analysis will be connected once Lovable Cloud is enabled");
      
      // Demo data
      setSceneData({
        characters: ["John", "Sarah"],
        actions: ["enters", "follows", "running"],
        emotions: ["terrified", "tense"],
        setting: "abandoned warehouse"
      });
      
      setShotList([
        "1. Wide establishing shot - Abandoned warehouse exterior at dusk",
        "2. Medium shot - John enters through broken door, hesitant",
        "3. Close-up - John's face showing fear and tension",
        "4. Over-the-shoulder - Sarah behind with flashlight",
        "5. Wide interior - Dark warehouse with dramatic lighting",
        "6. Push-in - Tension building as they move deeper",
        "7. Dutch angle - Disorienting perspective for atmosphere",
        "8. Quick cut close-ups - Both react to sudden crash",
        "9. Handheld tracking shot - Following them as they run",
        "10. Wide shot - Exit framing as they flee"
      ]);
      
    } catch (error) {
      toast.error("Analysis failed. Please try again.");
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClear = () => {
    setSceneText("");
    setSceneData(null);
    setShotList([]);
  };

  return (
    <div className="min-h-screen bg-gradient-cinema">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-gold rounded-lg">
              <Film className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">CineAngle AI</h1>
              <p className="text-sm text-muted-foreground">Professional Camera Planning Tool</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <Card className="p-6 bg-card border-border shadow-glow">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold text-foreground">Scene Description</h2>
            </div>
            
            <Textarea
              placeholder="Describe your scene... e.g., 'John enters the abandoned warehouse slowly. The atmosphere is tense. He looks terrified. Sarah follows behind with a flashlight. Suddenly, a loud crash echoes and both start running.'"
              value={sceneText}
              onChange={(e) => setSceneText(e.target.value)}
              className="min-h-[300px] mb-4 bg-secondary border-border text-foreground placeholder:text-muted-foreground resize-none"
            />

            <div className="flex gap-3">
              <Button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="flex-1 bg-gradient-gold hover:opacity-90 text-primary-foreground font-semibold"
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent mr-2" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Camera className="w-4 h-4 mr-2" />
                    Generate Camera Plan
                  </>
                )}
              </Button>
              
              <Button
                onClick={handleClear}
                variant="outline"
                className="border-border hover:bg-secondary"
              >
                Clear
              </Button>
            </div>
          </Card>

          {/* Results Section */}
          <div className="space-y-6">
            {sceneData && <SceneAnalysis data={sceneData} />}
            {shotList.length > 0 && <ShotList shots={shotList} />}
            
            {!sceneData && !shotList.length && (
              <Card className="p-12 bg-card border-border text-center">
                <Camera className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Enter a scene description and click "Generate Camera Plan" to see AI-powered cinematography suggestions
                </p>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
