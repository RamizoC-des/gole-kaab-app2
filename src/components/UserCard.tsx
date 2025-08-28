import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Users, Heart, Accessibility, MessageSquare } from 'lucide-react';

interface UserCardProps {
  user: {
    name: string;
    type: string;
    posts: number;
    joined: string;
  };
}

export default function UserCard({ user }: UserCardProps) {
  const getUserTypeColor = (type: string) => {
    switch (type) {
      case 'youth': return 'bg-blue-500';
      case 'women': return 'bg-pink-500';
      case 'pwd': return 'bg-purple-500';
      default: return 'bg-green-500';
    }
  };

  const getUserTypeLabel = (type: string) => {
    switch (type) {
      case 'youth': return 'Youth';
      case 'women': return 'Women';
      case 'pwd': return 'PWD';
      default: return 'General';
    }
  };

  const getUserTypeIcon = (type: string) => {
    switch (type) {
      case 'youth': return Users;
      case 'women': return Heart;
      case 'pwd': return Accessibility;
      default: return Users;
    }
  };

  const TypeIcon = getUserTypeIcon(user.type);

  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
      <div className="flex items-center space-x-3">
        <Avatar className="w-10 h-10">
          <AvatarFallback className={`${getUserTypeColor(user.type)} text-white`}>
            {user.name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-medium text-gray-900 text-sm">{user.name}</p>
          <div className="flex items-center space-x-2">
            <Badge className={`${getUserTypeColor(user.type)} text-white text-xs flex items-center space-x-1`}>
              <TypeIcon className="w-2 h-2" />
              <span>{getUserTypeLabel(user.type)}</span>
            </Badge>
          </div>
          <p className="text-xs text-gray-500">{user.posts} posts • {user.joined}</p>
        </div>
      </div>
      <Button variant="ghost" size="sm">
        <MessageSquare className="w-4 h-4" />
      </Button>
    </div>
  );
}