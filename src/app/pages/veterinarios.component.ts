import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Veterinario {
  id: string;
  nome: string;
  crmv: string;
  especialidade: string;
  telefone: string;
  email: string;
  status: string;
}

const VETERINARIOS: Veterinario[] = [
  { id: '1', nome: 'Dra. Beatriz Fontes', crmv: 'CRMV-SP 12.345', especialidade: 'Clínica Geral', telefone: '(11) 99100-2345', email: 'beatriz.fontes@vetpanel.com', status: 'Ativo' },
  { id: '2', nome: 'Dr. Henrique Souza', crmv: 'CRMV-SP 23.456', especialidade: 'Dermatologia', telefone: '(11) 98200-3456', email: 'henrique.souza@vetpanel.com', status: 'Ativo' },
  { id: '3', nome: 'Dra. Carla Vieira', crmv: 'CRMV-SP 34.567', especialidade: 'Animais Exóticos', telefone: '(11) 97300-4567', email: 'carla.vieira@vetpanel.com', status: 'Ativo' },
  { id: '4', nome: 'Dr. Paulo Moreira', crmv: 'CRMV-SP 45.678', especialidade: 'Ortopedia', telefone: '(11) 96400-5678', email: 'paulo.moreira@vetpanel.com', status: 'Férias' },
  { id: '5', nome: 'Dra. Larissa Duarte', crmv: 'CRMV-SP 56.789', especialidade: 'Oncologia', telefone: '(11) 95500-6789', email: 'larissa.duarte@vetpanel.com', status: 'Ativo' },
];

@Component({
  selector: 'app-veterinarios',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-title-sm font-bold text-heading">Veterinários</h1>
          <p class="mt-1 text-sm text-muted">Equipe de médicos veterinários da clínica.</p>
        </div>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <app-icon name="plus" [size]="16" /> Novo veterinário
        </button>
      </div>

      <app-card title="Equipe Veterinária" subtitle="Pesquise por nome, CRMV ou especialidade" icon="stethoscope" [hasHeaderSlot]="true">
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
            <option value="Ativo">Ativo</option>
            <option value="Férias">Férias</option>
          </select>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th class="py-3 pr-4 font-medium">Nome</th>
                <th class="py-3 pr-4 font-medium">CRMV</th>
                <th class="py-3 pr-4 font-medium">Especialidade</th>
                <th class="py-3 pr-4 font-medium">Telefone</th>
                <th class="py-3 pr-4 font-medium">E-mail</th>
                <th class="py-3 pr-4 font-medium">Status</th>
                <th class="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-themed">
              @for (row of filtered(); track row.id) {
                <tr class="text-body">
                  <td class="py-3 pr-4">
                    <div class="flex items-center gap-3">
                      <span class="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                        {{ initials(row.nome) }}
                      </span>
                      <span class="font-medium text-heading">{{ row.nome }}</span>
                    </div>
                  </td>
                  <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.crmv }}</td>
                  <td class="py-3 pr-4">{{ row.especialidade }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.telefone }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.email }}</td>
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
                  <td colspan="7" class="py-8 text-center text-sm text-muted">Nenhum veterinário encontrado.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </app-card>
    </div>
  `,
})
export class VeterinariosPageComponent implements OnInit {
  private ui = inject(UiService);

  search = '';
  statusFilter = '';
  selected = signal<string[]>([]);

  filtered = computed(() => {
    return VETERINARIOS.filter((r) => {
      if (this.search && !r.nome.toLowerCase().includes(this.search.toLowerCase()) && !r.especialidade.toLowerCase().includes(this.search.toLowerCase()) && !r.crmv.toLowerCase().includes(this.search.toLowerCase())) return false;
      if (this.statusFilter && r.status !== this.statusFilter) return false;
      return true;
    });
  });

  ngOnInit() {
    this.ui.setPageTitle('Veterinários');
  }

  initials(nome: string): string {
    return nome.replace(/^(Dr\.|Dra\.)\s+/, '').split(' ').slice(0, 2).map((w) => w[0]?.toUpperCase()).join('');
  }

  statusClass(status: string) {
    if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
    return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500';
  }
}
