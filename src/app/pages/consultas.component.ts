import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Consulta {
  id: string;
  pet: string;
  tutor: string;
  veterinario: string;
  data: string;
  motivo: string;
  status: string;
}

const CONSULTAS: Consulta[] = [
  { id: '1', pet: 'Thor', tutor: 'Carlos Mendes', veterinario: 'Dra. Beatriz Fontes', data: '28/06/2026', motivo: 'Vacinação', status: 'Concluída' },
  { id: '2', pet: 'Mel', tutor: 'Ana Paula Ramos', veterinario: 'Dr. Henrique Souza', data: '28/06/2026', motivo: 'Retorno pós-cirurgia', status: 'Concluída' },
  { id: '3', pet: 'Bob', tutor: 'Fábio Lopes', veterinario: 'Dra. Beatriz Fontes', data: '28/06/2026', motivo: 'Consulta de rotina', status: 'Aguardando' },
  { id: '4', pet: 'Luna', tutor: 'Juliana Costa', veterinario: 'Dr. Henrique Souza', data: '28/06/2026', motivo: 'Dermatite', status: 'Aguardando' },
  { id: '5', pet: 'Max', tutor: 'Roberto Silva', veterinario: 'Dra. Carla Vieira', data: '27/06/2026', motivo: 'Emergência', status: 'Cancelada' },
  { id: '6', pet: 'Pipa', tutor: 'Fernanda Nunes', veterinario: 'Dra. Carla Vieira', data: '27/06/2026', motivo: 'Check-up', status: 'Concluída' },
  { id: '7', pet: 'Simba', tutor: 'Diego Alves', veterinario: 'Dr. Henrique Souza', data: '27/06/2026', motivo: 'Vermifugação', status: 'Concluída' },
  { id: '8', pet: 'Nina', tutor: 'Camila Torres', veterinario: 'Dra. Beatriz Fontes', data: '26/06/2026', motivo: 'Pós-operatório', status: 'Concluída' },
  { id: '9', pet: 'Doce', tutor: 'Mariana Lima', veterinario: 'Dr. Henrique Souza', data: '26/06/2026', motivo: 'Vacinação V10', status: 'Concluída' },
  { id: '10', pet: 'Rex', tutor: 'Paulo Santos', veterinario: 'Dra. Carla Vieira', data: '25/06/2026', motivo: 'Avaliação nutricional', status: 'Concluída' },
];

@Component({
  selector: 'app-consultas',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-title-sm font-bold text-heading">Consultas</h1>
          <p class="mt-1 text-sm text-muted">Histórico e agendamentos de consultas veterinárias.</p>
        </div>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <app-icon name="plus" [size]="16" /> Agendar consulta
        </button>
      </div>

      <app-card title="Lista de Consultas" subtitle="Filtre por status ou pesquise por pet/tutor" icon="stethoscope" [hasHeaderSlot]="true">
        <div card-toolbar class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <app-icon name="search" [size]="16" />
            </span>
            <input
              [(ngModel)]="search"
              placeholder="Buscar..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            [(ngModel)]="statusFilter"
            class="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          >
            <option value="">Todos</option>
            <option value="Concluída">Concluída</option>
            <option value="Aguardando">Aguardando</option>
            <option value="Cancelada">Cancelada</option>
          </select>
        </div>

        @if (selected().length > 0) {
          <div class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span class="font-medium text-brand-700 dark:text-brand-400">
              {{ selected().length }} {{ selected().length === 1 ? 'consulta selecionada' : 'consultas selecionadas' }}
            </span>
            <div class="flex gap-2">
              <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
              <button class="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Cancelar</button>
            </div>
          </div>
        }

        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th class="w-12 py-3">
                  <input type="checkbox" [checked]="allSelected()" (change)="toggleAll()" class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                </th>
                <th class="py-3 pr-4 font-medium">Pet</th>
                <th class="py-3 pr-4 font-medium">Tutor</th>
                <th class="py-3 pr-4 font-medium">Veterinário</th>
                <th class="py-3 pr-4 font-medium">Data</th>
                <th class="py-3 pr-4 font-medium">Motivo</th>
                <th class="py-3 pr-4 font-medium">Status</th>
                <th class="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-themed">
              @for (row of filtered(); track row.id) {
                <tr class="text-body">
                  <td class="py-3">
                    <input type="checkbox" [checked]="selected().includes(row.id)" (change)="toggleRow(row.id)" class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                  </td>
                  <td class="py-3 pr-4 font-medium text-heading">{{ row.pet }}</td>
                  <td class="py-3 pr-4">{{ row.tutor }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.veterinario }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.data }}</td>
                  <td class="py-3 pr-4">{{ row.motivo }}</td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="statusClass(row.status)">{{ row.status }}</span>
                  </td>
                  <td class="py-3 pr-4">
                    <div class="flex items-center justify-end gap-1">
                      <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800"><app-icon name="eye" [size]="16" /></button>
                      <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800"><app-icon name="edit" [size]="16" /></button>
                      <button class="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15"><app-icon name="trash" [size]="16" /></button>
                    </div>
                  </td>
                </tr>
              }
              @if (filtered().length === 0) {
                <tr>
                  <td colspan="8" class="py-8 text-center text-sm text-muted">Nenhuma consulta encontrada.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </app-card>
    </div>
  `,
})
export class ConsultasPageComponent implements OnInit {
  private ui = inject(UiService);

  search = '';
  statusFilter = '';
  selected = signal<string[]>([]);

  filtered = computed(() => {
    return CONSULTAS.filter((r) => {
      if (this.search && !r.pet.toLowerCase().includes(this.search.toLowerCase()) && !r.tutor.toLowerCase().includes(this.search.toLowerCase()) && !r.motivo.toLowerCase().includes(this.search.toLowerCase())) return false;
      if (this.statusFilter && r.status !== this.statusFilter) return false;
      return true;
    });
  });

  allSelected = computed(() => {
    const f = this.filtered();
    return f.length > 0 && f.every((r) => this.selected().includes(r.id));
  });

  ngOnInit() {
    this.ui.setPageTitle('Consultas');
  }

  toggleAll() {
    if (this.allSelected()) this.selected.set([]);
    else this.selected.set(this.filtered().map((r) => r.id));
  }

  toggleRow(id: string) {
    this.selected.update((arr) => (arr.includes(id) ? arr.filter((s) => s !== id) : [...arr, id]));
  }

  statusClass(status: string) {
    if (status === 'Concluída') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
    if (status === 'Aguardando') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500';
    return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500';
  }
}
