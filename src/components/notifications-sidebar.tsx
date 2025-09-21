"use client";

import { motion } from "motion/react";
import { Bell, Activity, User, Bug, GitBranch, FileText, Settings, Trash2 } from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";

const notifications = [
  {
    id: 1,
    type: 'bug',
    icon: Bug,
    title: 'You have a bug that needs...',
    time: '9h',
    avatar: 'B'
  },
  {
    id: 2,
    type: 'user',
    icon: User,
    title: 'New user registered',
    time: '5h minutes ago',
    avatar: 'N'
  },
  {
    id: 3,
    type: 'bug',
    icon: Bug,
    title: 'You have a bug that needs...',
    time: '1 hour ago',
    avatar: 'Y'
  },
  {
    id: 4,
    type: 'subscribe',
    icon: User,
    title: 'Andi Lane subscribed to you',
    time: 'Today',
    avatar: 'A'
  }
];

const activities = [
  {
    id: 1,
    type: 'bug',
    icon: Bug,
    title: 'You have a bug that needs...',
    time: '9h',
    avatar: 'B'
  },
  {
    id: 2,
    type: 'release',
    icon: GitBranch,
    title: 'Released a new version',
    time: '12h',
    avatar: 'R'
  },
  {
    id: 3,
    type: 'submit',
    icon: FileText,
    title: 'Submitted a bug',
    time: '12 hours ago',
    avatar: 'S'
  },
  {
    id: 4,
    type: 'modify',
    icon: Settings,
    title: 'Modified A data in Page X',
    time: 'Today',
    avatar: 'M'
  },
  {
    id: 5,
    type: 'delete',
    icon: Trash2,
    title: 'Deleted a page in Project X',
    time: 'Feb 2, 2024',
    avatar: 'D'
  }
];

const contacts = [
  { name: 'Natali Craig', avatar: 'NC' },
  { name: 'Drew Cano', avatar: 'DC' },
  { name: 'Orlando Diggs', avatar: 'OD' },
  { name: 'Andi Lane', avatar: 'AL' },
  { name: 'Kate Morrison', avatar: 'KM' },
  { name: 'Koray Okumus', avatar: 'KO' },
];

export function NotificationsSidebar() {
  return (
    <motion.aside 
      className="w-80 bg-background border-l border-border flex flex-col"
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Notifications Section */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground">Notifications</h3>
          <Button variant="ghost" size="sm">
            <Bell className="w-4 h-4" />
          </Button>
        </div>
        
        <ScrollArea className="h-48">
          <div className="space-y-3">
            {notifications.map((notification, index) => (
              <motion.div
                key={notification.id}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
                className="flex items-start gap-3 p-2 rounded-lg hover:bg-accent transition-colors cursor-pointer"
              >
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                    {notification.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground truncate">{notification.title}</p>
                  <p className="text-xs text-muted-foreground">{notification.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Activities Section */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground">Activities</h3>
          <Button variant="ghost" size="sm">
            <Activity className="w-4 h-4" />
          </Button>
        </div>
        
        <ScrollArea className="h-48">
          <div className="space-y-3">
            {activities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.3 }}
                className="flex items-start gap-3 p-2 rounded-lg hover:bg-accent transition-colors cursor-pointer"
              >
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-muted text-muted-foreground text-xs">
                    {activity.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground truncate">{activity.title}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Contacts Section */}
      <div className="p-4 flex-1">
        <h3 className="font-semibold text-foreground mb-4">Contacts</h3>
        
        <div className="space-y-3">
          {contacts.map((contact, index) => (
            <motion.div
              key={contact.name}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.8 + index * 0.1, duration: 0.3 }}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent transition-colors cursor-pointer"
            >
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-chart-2 text-white text-xs">
                  {contact.avatar}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm text-foreground">{contact.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.aside>
  );
}