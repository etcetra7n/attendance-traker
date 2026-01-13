import { useAttendance } from "@/hooks/use-attendance";
import { SubjectCard } from "@/components/SubjectCard";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { GraduationCap, RotateCcw, LayoutDashboard, CalendarDays, TrendingUp, AlertCircle, Plus, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

export default function Dashboard() {
  const { 
    subjects, 
    isLoading, 
    markPresent, 
    markAbsent, 
    resetSubject,
    resetAll,
    addSubject,
    removeSubject,
    updateSubject,
    getPercentage,
    stats 
  } = useAttendance();

  const [newSubjectName, setNewSubjectName] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const handleAddSubject = () => {
    if (newSubjectName.trim()) {
      addSubject(newSubjectName.trim());
      setNewSubjectName("");
      setIsAddDialogOpen(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
          <p className="text-muted-foreground font-medium animate-pulse">Loading tracker...</p>
        </div>
      </div>
    );
  }

  const isCritical = stats.totalPercentage < 75;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold font-display tracking-tight hidden sm:block">
                Scholar<span className="text-primary">Track</span>
              </h1>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={resetAll} className="hidden sm:flex text-muted-foreground hover:text-destructive">
               <RotateCcw className="w-4 h-4 mr-2" />
               Reset All
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-10 max-w-7xl">
        {/* Overview Stats Section */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-card to-secondary/50 border border-border/50 p-6 md:p-10 shadow-xl">
           <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
           <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-60 h-60 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

           <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
             <div className="text-center md:text-left space-y-2">
               <h2 className="text-3xl md:text-4xl font-bold font-display">Overall Attendance</h2>
               <p className="text-muted-foreground text-lg max-w-md">
                 Track your academic progress across all {subjects.length} subjects.
                 {isCritical && (
                   <span className="block mt-2 text-destructive font-semibold flex items-center gap-2 justify-center md:justify-start">
                     <AlertCircle className="w-5 h-5" />
                     Action needed: Attendance below 75%
                   </span>
                 )}
               </p>
             </div>

             <div className="flex items-center gap-6 md:gap-12">
               <div className="flex flex-col items-center">
                 <div className={cn(
                   "text-5xl md:text-7xl font-bold font-display tracking-tighter mb-1",
                   isCritical ? "text-destructive" : "text-gradient"
                 )}>
                   {stats.totalPercentage}%
                 </div>
                 <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground uppercase tracking-widest">
                   <TrendingUp className="w-4 h-4" />
                   <span>Current Rate</span>
                 </div>
               </div>
               
               <div className="w-px h-20 bg-border hidden md:block" />
               
               <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-left">
                  <div>
                    <div className="text-2xl font-bold font-display text-foreground">{stats.totalPresents}</div>
                    <div className="text-xs text-muted-foreground font-medium uppercase">Present</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold font-display text-foreground">{stats.totalAbsents}</div>
                    <div className="text-xs text-muted-foreground font-medium uppercase">Absent</div>
                  </div>
                  <div className="col-span-2 pt-2 border-t border-border/50 mt-1">
                    <div className="text-xl font-bold font-display text-foreground">{stats.totalClasses}</div>
                    <div className="text-xs text-muted-foreground font-medium uppercase flex items-center gap-1">
                      <CalendarDays className="w-3 h-3" /> Total Classes
                    </div>
                  </div>
               </div>
             </div>
           </div>
        </section>

        {/* Subjects Grid */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <LayoutDashboard className="w-5 h-5 text-primary" />
              <h2 className="text-2xl font-bold font-display">Subject Breakdown</h2>
            </div>

            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="shadow-lg shadow-primary/20">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Subject
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Subject</DialogTitle>
                </DialogHeader>
                <div className="py-4 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="subject-name">Subject Name</Label>
                    <Input
                      id="subject-name"
                      placeholder="e.g. Mathematics"
                      value={newSubjectName}
                      onChange={(e) => setNewSubjectName(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddSubject()}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
                  <Button onClick={handleAddSubject}>Add Subject</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <AnimatePresence>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
              {subjects.map((subject) => (
                <SubjectCard
                  key={subject.id}
                  subject={subject}
                  percentage={getPercentage(subject.presents, subject.absents)}
                  onPresent={markPresent}
                  onAbsent={markAbsent}
                  onReset={resetSubject}
                  onRemove={removeSubject}
                  onUpdate={updateSubject}
                />
              ))}
            </div>
          </AnimatePresence>
        </section>
        
        {/* Footer */}
        <footer className="text-center py-8 text-sm text-muted-foreground">
          <p>Local storage enabled • Your data stays in your browser</p>
          <p>Made by <a className="text-primary" href="https://linktr.ee/etcetra7n" target="_blank" rel="noopener noreferrer">John <ExternalLink className="inline text-primary w-3 h-3 ml-1 mb-1"/></a></p>
        </footer>
      </main>
    </div>
  );
}
