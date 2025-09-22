import { TelegramWebApp, TelegramUser } from '@/types/telegram';

export class TelegramService {
  private static instance: TelegramService;
  public tg: TelegramWebApp | null = null;
  public user: TelegramUser | null = null;
  public isDemo: boolean = true;

  private constructor() {
    this.initialize();
  }

  public static getInstance(): TelegramService {
    if (!TelegramService.instance) {
      TelegramService.instance = new TelegramService();
    }
    return TelegramService.instance;
  }

  private initialize() {
    if (typeof window !== 'undefined') {
      this.tg = window.Telegram?.WebApp || null;
      this.isDemo = !this.tg || this.tg.platform === 'unknown';
      
      if (this.tg) {
        this.setupTelegramApp();
        this.user = this.tg.initDataUnsafe?.user || null;
      }
    }
  }

  private setupTelegramApp() {
    if (!this.tg) return;

    // Initialize Telegram Mini App
    this.tg.ready();
    this.tg.expand();
    
    // Set theme colors
    this.tg.setHeaderColor('#667eea');
    this.tg.setBackgroundColor('#ffffff');
    
    // Enable closing confirmation
    this.tg.enableClosingConfirmation();
    
    // Handle back button
    this.tg.BackButton.onClick(() => {
      this.tg?.close();
    });
    
    // Show back button if needed
    if (this.tg.platform !== 'unknown') {
      this.tg.BackButton.show();
    }
  }

  public sendData(data: string) {
    if (this.tg && !this.isDemo) {
      this.tg.sendData(data);
    }
  }

  public close() {
    if (this.tg) {
      this.tg.close();
    }
  }

  public showMainButton(text: string, callback: () => void) {
    if (this.tg) {
      this.tg.MainButton.setText(text);
      this.tg.MainButton.onClick(callback);
      this.tg.MainButton.show();
    }
  }

  public hideMainButton() {
    if (this.tg) {
      this.tg.MainButton.hide();
    }
  }
}

export const telegramService = TelegramService.getInstance();
