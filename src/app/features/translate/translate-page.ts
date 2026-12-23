import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import type { MessageKey } from '../../core/i18n/messages';
import { LanguageStore } from '../../core/i18n/language-store';

/**
 * Khu Luyện dịch: trang giới thiệu và nút mở trang luyện dịch thật.
 *
 * Trang luyện dịch chạy trên claude.ai (artifact) để gọi Claude bằng gói của chủ
 * tài khoản, không cần API key. Nó không nhúng được vào GitHub Pages nên ở đây chỉ
 * mở sang tab mới. Mã nguồn: artifacts/luyen-dich/index.html.
 */
@Component({
  selector: 'app-translate-page',
  templateUrl: './translate-page.html',
  styleUrl: './translate-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TranslatePage {
  private readonly lang = inject(LanguageStore);
  protected readonly t = this.lang.t.bind(this.lang);
  protected readonly url = 'https://claude.ai/artifact/CDWpa3A4HjLJ7u1CySf4r5';
  protected readonly steps: readonly MessageKey[] = [
    'translate.step1',
    'translate.step2',
    'translate.step3',
    'translate.step4',
  ];
  protected readonly levels: readonly { id: string; key: MessageKey }[] = [
    { id: 'A1', key: 'translate.level.A1' },
    { id: 'A2', key: 'translate.level.A2' },
    { id: 'B1', key: 'translate.level.B1' },
    { id: 'B2', key: 'translate.level.B2' },
    { id: 'C1', key: 'translate.level.C1' },
    { id: 'C2', key: 'translate.level.C2' },
  ];
}
