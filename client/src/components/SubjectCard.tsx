import { type Subject } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, RotateCcw, Settings2, Trash2, Pencil } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

interface SubjectCardProps {
  subject: Subject;
  onPresent: (id: string) => void;
  onAbsent: (id: string) => void;
  onReset: (id: string) => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, name: string) => void;
  percentage: number;
}

export function SubjectCard({ 
  subject, 
  onPresent, 
  onAbsent, 
  onReset, 
  onRemove,
  onUpdate,
  percentage 
}: SubjectCardProps) {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);
  const [editName, setEditName] = useState(subject.name);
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
        "group relative overflow-hidden rounded-xl border bg-card shadow-sm transition-all duration-300 hover:shadow-lg dark:hover:shadow-primary/5",
        "sm:p-4 p-3",
        cardBorderColor
      )}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mt-8 -mr-8 w-24 h-24 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Mobile: Horizontal Bar Layout */}
      <div className="sm:hidden relative z-10 flex items-center gap-3">
        {/* Left Section - Name & Stats */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-sm font-bold font-display tracking-tight text-foreground truncate">{subject.name}</h3>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground opacity-70">
                  <Settings2 className="w-3 h-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => {
                  setEditName(subject.name);
                  setIsEditDialogOpen(true);
                }}>
                  <Pencil className="w-4 h-4 mr-2" />
                  Rename
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setIsResetDialogOpen(true)}>
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset Counts
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => {
                    if (window.confirm(`Are you sure you want to remove ${subject.name}?`)) {
                      onRemove(subject.id);
                    }
                  }}
                  className="text-destructive focus:text-destructive"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Remove
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          
          <div className="flex items-center gap-3">
            <div className={cn(
              "flex items-baseline gap-1",
              isLowAttendance ? "text-destructive" : "text-primary"
            )}>
              <span className="text-xl font-bold font-display tracking-tighter">{percentage}%</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">P:{subject.presents}</span>
              <span className="font-semibold text-rose-600 dark:text-rose-400">A:{subject.absents}</span>
            </div>
          </div>
          
          <Progress value={percentage} className="h-1.5 bg-secondary mt-2" indicatorClassName={progressColor} />
        </div>
        
        {/* Right Section - Buttons */}
        <div className="flex flex-col gap-1.5">
          <Button 
            onClick={() => onPresent(subject.id)}
            size="sm"
            className="h-8 px-3 bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-500/20 active:scale-95 transition-all text-[10px]"
          >
            <CheckCircle2 className="w-3 h-3" />
          </Button>
          <Button 
            onClick={() => onAbsent(subject.id)}
            variant="outline"
            size="sm"
            className="h-8 px-3 border-rose-200 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-300 dark:border-rose-900/50 dark:hover:bg-rose-900/20 dark:hover:text-rose-400 active:scale-95 transition-all text-[10px]"
          >
            <XCircle className="w-3 h-3" />
          </Button>
        </div>
      </div>

      {/* Desktop: Vertical Card Layout */}
      <div className="hidden sm:block relative z-10">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-base font-bold font-display tracking-tight text-foreground">{subject.name}</h3>
            <p className="text-xs text-muted-foreground mt-0.5 font-medium">
              Total Classes: {subject.presents + subject.absents}
            </p>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                  <Settings2 className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => {
                  setEditName(subject.name);
                  setIsEditDialogOpen(true);
                }}>
                  <Pencil className="w-4 h-4 mr-2" />
                  Rename
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setIsResetDialogOpen(true)}>
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset Counts
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => {
                    if (window.confirm(`Are you sure you want to remove ${subject.name}?`)) {
                      onRemove(subject.id);
                    }
                  }}
                  className="text-destructive focus:text-destructive"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Remove
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <div className={cn(
              "flex flex-col items-end",
              isLowAttendance ? "text-destructive" : "text-primary"
            )}>
              <span className="text-2xl font-bold font-display tracking-tighter">
                {percentage}%
              </span>
              <span className="text-[10px] font-medium text-muted-foreground">Attendance</span>
            </div>
          </div>
        </div>

        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Subject Name</DialogTitle>
            </DialogHeader>
            <div className="py-4 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Subject Name</Label>
                <Input
                  id="edit-name"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && editName.trim()) {
                      onUpdate(subject.id, editName.trim());
                      setIsEditDialogOpen(false);
                    }
                  }}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
              <Button 
                onClick={() => {
                  if (editName.trim()) {
                    onUpdate(subject.id, editName.trim());
                    setIsEditDialogOpen(false);
                  }
                }}
              >
                Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={isResetDialogOpen} onOpenChange={setIsResetDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Reset Attendance Data</DialogTitle>
            </DialogHeader>
            <div className="py-4">
              <p className="text-muted-foreground">
                Are you sure you want to reset the attendance counts for <span className="font-semibold text-foreground">{subject.name}</span>? This action cannot be undone.
              </p>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsResetDialogOpen(false)}>Cancel</Button>
              <Button 
                variant="destructive"
                onClick={() => {
                  onReset(subject.id);
                  setIsResetDialogOpen(false);
                }}
              >
                Reset Counts
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <div className="space-y-3">
          {/* Progress Bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-medium text-muted-foreground">
              <span>0%</span>
              <span className={cn(isLowAttendance && "text-destructive font-bold")}>75% Target</span>
              <span>100%</span>
            </div>
            <Progress value={percentage} className="h-2 bg-secondary" indicatorClassName={progressColor} />
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-2 py-1">
            <div className="bg-secondary/50 rounded-lg p-2 text-center border border-border/50">
              <span className="block text-lg font-bold text-emerald-600 dark:text-emerald-400 font-display">{subject.presents}</span>
              <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Present</span>
            </div>
            <div className="bg-secondary/50 rounded-lg p-2 text-center border border-border/50">
              <span className="block text-lg font-bold text-rose-600 dark:text-rose-400 font-display">{subject.absents}</span>
              <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Absent</span>
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-1">
            <Button 
              onClick={() => onPresent(subject.id)}
              size="sm"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-500/20 active:scale-95 transition-all text-xs"
            >
              <CheckCircle2 className="w-3 h-3" />
              Present
            </Button>
            <Button 
              onClick={() => onAbsent(subject.id)}
              variant="outline"
              size="sm"
              className="w-full border-rose-200 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-300 dark:border-rose-900/50 dark:hover:bg-rose-900/20 dark:hover:text-rose-400 active:scale-95 transition-all text-xs"
            >
              <XCircle className="w-3 h-3" />
              Absent
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
