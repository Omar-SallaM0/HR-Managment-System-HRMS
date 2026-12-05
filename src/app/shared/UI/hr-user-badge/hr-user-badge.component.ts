import { Component } from '@angular/core';

/**
 * Fixed HR profile badge shown at the top-right of every HR page header.
 * Put the profile picture at: public/images/omar-salam.jpg
 */
@Component({
  selector: 'app-hr-user-badge',
  standalone: true,
  template: `
    <div class="flex items-center gap-3">
      <div class="text-right hidden sm:block">
        <p class="text-sm font-semibold leading-none text-slate-900">Omar Salam</p>
        <p class="text-xs text-slate-500 mt-1">HR Director</p>
      </div>
      <img
        [src]="imageSrc"
        (error)="onImgError($event)"
        alt="Omar Salam"
        class="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover ring-2 ring-slate-100 flex-shrink-0 bg-slate-200"
      />
    </div>
  `,
})
export class HrUserBadgeComponent {
  imageSrc = 'images/omar-salam.jpg';

  onImgError(e: Event) {
    // fallback so the header never shows a broken image icon
    (e.target as HTMLImageElement).src =
      'data:image/svg+xml;utf8,' +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#cbd5e1"/><text x="50%" y="55%" text-anchor="middle" dominant-baseline="middle" font-family="Arial" font-size="16" fill="#475569">OS</text></svg>`
      );
  }
}
