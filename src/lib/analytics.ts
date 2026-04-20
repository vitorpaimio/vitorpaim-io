declare global {
  interface Window {
    gtag: (command: string, action: string, params?: Record<string, unknown>) => void
  }
}

export function trackScheduleCallClick(location: string): void {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'schedule_call', {
      button_location: location,
      method: 'cal_com_click',
      timestamp: new Date().toISOString(),
    })
  }
}

export function trackSocialLinkClick(platform: string): void {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'social_link_click', {
      platform,
      timestamp: new Date().toISOString(),
    })
  }
}
