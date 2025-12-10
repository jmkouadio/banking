import { Notification as NotificationType } from '@/types/banking';

interface NotificationProps {
  notification: NotificationType | null;
}

export const Notification = ({ notification }: NotificationProps) => {
  if (!notification) return null;

  return (
    <div className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-xl shadow-lg animate-slide-up ${
      notification.type === 'success' ? 'bg-success' : 'bg-destructive'
    } text-primary-foreground font-semibold`}>
      {notification.message}
    </div>
  );
};
