import { type Subject } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SubjectCardProps {
  subject: Subject;
  onPresent: (id: string) => void;
  onAbsent: (id: string) => void;
  onReset: (id: string) => void;
  percentage: number;
}

export function SubjectCard({ subject, onPresent, onAbsent, onReset, percentage }: SubjectCardProps) {
  const isLowAttendance = percentage < 75;
  const isPerfect = percentage === 100 && subject.presents > 0;
  
  // Dynamic color classes based on attendance
  const progressColor = isLowAttendance 
    ? "bg-destructive" 
    : isPerfect 
      ? "bg-emerald-500" 
      : "bg-primary";
      
  const cardBorderColor = isLowAttendance
    ? "border-destructive/20 hover:border-destructive/40"
    : "border-border/50 hover:border-primary/30";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      layout
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-lg dark:hover:shadow-primary/5",
        cardBorderColor
      )}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold font-display tracking-tight text-foreground">{subject.name}</h3>
            <p className="text-sm text-muted-foreground mt-1 font-medium">
              Total Classes: {subject.presents + subject.absents}
            </p>
          </div>
          
          <div className={cn(
            "flex flex-col items-end",
            isLowAttendance ? "text-destructive" : "text-primary"
          )}>
            <span className="text-3xl font-bold font-display tracking-tighter">
              {percentage}%
            </span>
            <span className="text-xs font-medium text-muted-foreground">Attendance</span>
          </div>
        </div>

        <div className="space-y-4">
          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium text-muted-foreground">
              <span>0%</span>
              <span className={cn(isLowAttendance && "text-destructive font-bold")}>75% Target</span>
              <span>100%</span>
            </div>
            <Progress value={percentage} className="h-3 bg-secondary" indicatorClassName={progressColor} />
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3 py-2">
            <div className="bg-secondary/50 rounded-lg p-2.5 text-center border border-border/50">
              <span className="block text-xl font-bold text-emerald-600 dark:text-emerald-400 font-display">{subject.presents}</span>
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Present</span>
            </div>
            <div className="bg-secondary/50 rounded-lg p-2.5 text-center border border-border/50">
              <span className="block text-xl font-bold text-rose-600 dark:text-rose-400 font-display">{subject.absents}</span>
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Absent</span>
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-3">
            <Button 
              onClick={() => onPresent(subject.id)}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
            >
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Present
            </Button>
            <Button 
              onClick={() => onAbsent(subject.id)}
              variant="outline"
              className="w-full border-rose-200 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-300 dark:border-rose-900/50 dark:hover:bg-rose-900/20 dark:hover:text-rose-400 active:scale-95 transition-all"
            >
              <XCircle className="w-4 h-4 mr-2" />
              Absent
            </Button>
          </div>
          
          <div className="pt-2 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
             <Button
                variant="ghost"
                size="sm"
                onClick={() => onReset(subject.id)}
                className="text-muted-foreground hover:text-destructive text-xs h-8"
             >
                <RotateCcw className="w-3 h-3 mr-1.5" />
                Reset Subject
             </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
