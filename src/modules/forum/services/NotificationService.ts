import { Notification } from "../models/Notification";
class NotificationService {
  async listar(userId: string) {
    return await Notification.find({ userId });
  }
}
export default new NotificationService();