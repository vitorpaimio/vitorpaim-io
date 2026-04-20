// Microsoft Clarity project ID
// Set NEXT_PUBLIC_CLARITY_ID in .env.local
export const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID ?? ''

export function getClarityScript(): string {
  if (!CLARITY_ID) return ''
  return `
    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window,document,"clarity","script","${CLARITY_ID}");
  `
}
