import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { StatsCardComponent } from '@app/components/ui/stats-card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

const CONSULTAS_MES = [
  { label: 'Jan', value: 55, total: '148' },
  { label: 'Fev', value: 68, total: '183' },
  { label: 'Mar', value: 72, total: '194' },
  { label: 'Abr', value: 80, total: '216' },
  { label: 'Mai', value: 90, total: '243' },
  { label: 'Jun', value: 65, total: '175' },
];

const ESPECIES = [
  { label: 'Cão', total: '1.248', delta: '+6,2%', bg: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400' },
  { label: 'Gato', total: '834', delta: '+11,4%', bg: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' },
  { label: 'Ave', total: '312', delta: '+3,8%', bg: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500' },
  { label: 'Réptil', total: '97', delta: '+1,2%', bg: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500' },
  { label: 'Outros', total: '59', delta: '-0,5%', bg: 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500' },
];

const RECENTES = [
  { id: 1, pet: 'Thor', initials: 'TH', tutor: 'Carlos Mendes', motivo: 'Vacinação', status: 'Concluída', data: 'Hoje, 09:15' },
  { id: 2, pet: 'Mel', initials: 'ML', tutor: 'Ana Paula Ramos', motivo: 'Retorno pós-cirurgia', status: 'Concluída', data: 'Hoje, 10:30' },
  { id: 3, pet: 'Bob', initials: 'BO', tutor: 'Fábio Lopes', motivo: 'Consulta de rotina', status: 'Aguardando', data: 'Hoje, 14:00' },
  { id: 4, pet: 'Luna', initials: 'LU', tutor: 'Juliana Costa', motivo: 'Dermatite', status: 'Aguardando', data: 'Hoje, 15:30' },
  { id: 5, pet: 'Max', initials: 'MX', tutor: 'Roberto Silva', motivo: 'Emergência', status: 'Cancelada', data: 'Ontem, 18:45' },
];

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CardComponent, StatsCardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-title-sm font-bold text-heading">Dashboard</h1>
          <p class="mt-1 text-sm text-muted">Visão geral da clínica nos últimos 30 dias.</p>
        </div>
        <div class="flex items-center gap-2">
          <select class="surface-card h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring">
            <option>Últimos 30 dias</option>
            <option>Últimos 7 dias</option>
            <option>Este mês</option>
            <option>Este ano</option>
          </select>
          <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
            <app-icon name="plus" [size]="16" /> Nova consulta
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <app-stats-card title="Pets cadastrados" value="2.550" icon="paw" accent="brand" trend="up" trendValue="8,3%" />
        <app-stats-card title="Consultas este mês" value="243" icon="stethoscope" accent="success" trend="up" trendValue="12,5%" />
        <app-stats-card title="Vacinas aplicadas" value="1.087" icon="syringe" accent="warning" trend="up" trendValue="5,1%" />
        <app-stats-card title="Tutores ativos" value="1.834" icon="users" accent="info" trend="up" trendValue="4,2%" />
      </div>

      <div class="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <app-card title="Consultas mensais" subtitle="Volume comparativo do semestre" icon="chart" class="xl:col-span-2 block">
          <div class="space-y-4">
            @for (row of consultasMes; track row.label) {
              <div class="flex items-center gap-4">
                <span class="w-12 text-xs font-medium text-muted">{{ row.label }}</span>
                <div class="flex h-3 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                  <div class="bg-brand-500 transition-all" [style.width.%]="row.value"></div>
                </div>
                <span class="w-16 text-right text-sm font-medium text-heading">{{ row.total }}</span>
              </div>
            }
          </div>
        </app-card>

        <app-card title="Pets por espécie" subtitle="Distribuição do cadastro" icon="paw">
          <ul class="space-y-4">
            @for (esp of especies; track esp.label) {
              <li class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <span class="flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold" [class]="esp.bg">
                    {{ esp.label.charAt(0) }}
                  </span>
                  <div>
                    <p class="text-sm font-medium text-heading">{{ esp.label }}</p>
                    <p class="text-xs text-muted">{{ esp.total }} pets</p>
                  </div>
                </div>
                <span class="text-xs font-semibold" [class]="esp.delta.startsWith('-') ? 'text-error-500' : 'text-success-600'">{{ esp.delta }}</span>
              </li>
            }
          </ul>
        </app-card>
      </div>

      <app-card title="Consultas recentes" subtitle="Últimas consultas registradas hoje" icon="stethoscope">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th class="py-3 pr-4 font-medium">Pet</th>
                <th class="py-3 pr-4 font-medium">Tutor</th>
                <th class="py-3 pr-4 font-medium">Motivo</th>
                <th class="py-3 pr-4 font-medium">Status</th>
                <th class="py-3 pr-4 font-medium">Horário</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-themed">
              @for (row of recentes; track row.id) {
                <tr class="text-body">
                  <td class="py-3 pr-4">
                    <div class="flex items-center gap-3">
                      <span class="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">{{ row.initials }}</span>
                      <span class="text-heading font-medium">{{ row.pet }}</span>
                    </div>
                  </td>
                  <td class="py-3 pr-4">{{ row.tutor }}</td>
                  <td class="py-3 pr-4">{{ row.motivo }}</td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="statusClass(row.status)">{{ row.status }}</span>
                  </td>
                  <td class="py-3 pr-4 text-muted">{{ row.data }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </app-card>
    </div>
  `,
})
export class DashboardPageComponent implements OnInit {
  private ui = inject(UiService);

  protected consultasMes = CONSULTAS_MES;
  protected especies = ESPECIES;
  protected recentes = RECENTES;

  ngOnInit() {
    this.ui.setPageTitle('Dashboard');
  }

  statusClass(status: string) {
    if (status === 'Concluída') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
    if (status === 'Aguardando') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500';
    return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500';
  }
}
