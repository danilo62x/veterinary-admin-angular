import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Tutor {
  id: string;
  nome: string;
  telefone: string;
  email: string;
  nPets: number;
  cidade: string;
  status: string;
}

const TUTORES: Tutor[] = [
  { id: '1', nome: 'Carlos Mendes', telefone: '(11) 99234-5678', email: 'carlos.mendes@email.com', nPets: 2, cidade: 'São Paulo', status: 'Ativo' },
  { id: '2', nome: 'Ana Paula Ramos', telefone: '(11) 98765-4321', email: 'anaramos@email.com', nPets: 1, cidade: 'Guarulhos', status: 'Ativo' },
  { id: '3', nome: 'Fábio Lopes', telefone: '(11) 97654-3210', email: 'fabio.lopes@email.com', nPets: 3, cidade: 'São Paulo', status: 'Ativo' },
  { id: '4', nome: 'Juliana Costa', telefone: '(11) 96543-2109', email: 'juliana.costa@email.com', nPets: 1, cidade: 'Osasco', status: 'Ativo' },
  { id: '5', nome: 'Roberto Silva', telefone: '(11) 95432-1098', email: 'roberto.silva@email.com', nPets: 2, cidade: 'São Paulo', status: 'Inativo' },
  { id: '6', nome: 'Fernanda Nunes', telefone: '(11) 94321-0987', email: 'fernanda.nunes@email.com', nPets: 1, cidade: 'Mogi das Cruzes', status: 'Ativo' },
  { id: '7', nome: 'Diego Alves', telefone: '(11) 93210-9876', email: 'diego.alves@email.com', nPets: 1, cidade: 'São Paulo', status: 'Ativo' },
  { id: '8', nome: 'Camila Torres', telefone: '(11) 92109-8765', email: 'camila.torres@email.com', nPets: 2, cidade: 'Santo André', status: 'Ativo' },
  { id: '9', nome: 'Mariana Lima', telefone: '(21) 99876-5432', email: 'mariana.lima@email.com', nPets: 1, cidade: 'Rio de Janeiro', status: 'Ativo' },
  { id: '10', nome: 'Paulo Santos', telefone: '(21) 98765-4321', email: 'paulo.santos@email.com', nPets: 1, cidade: 'Niterói', status: 'Ativo' },
];

@Component({
  selector: 'app-tutores',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-title-sm font-bold text-heading">Tutores</h1>
          <p class="mt-1 text-sm text-muted">Responsáveis pelos animais cadastrados na clínica.</p>
        </div>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <app-icon name="plus" [size]="16" /> Novo tutor
        </button>
      </div>

      <app-card title="Lista de Tutores" subtitle="Pesquise por nome, email ou cidade" icon="users" [hasHeaderSlot]="true">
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
            <option value="Inativo">Inativo</option>
          </select>
        </div>

        @if (selected().length > 0) {
          <div class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span class="font-medium text-brand-700 dark:text-brand-400">
              {{ selected().length }} {{ selected().length === 1 ? 'tutor selecionado' : 'tutores selecionados' }}
            </span>
            <div class="flex gap-2">
              <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
              <button class="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Excluir</button>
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
                <th class="py-3 pr-4 font-medium">Nome</th>
                <th class="py-3 pr-4 font-medium">Telefone</th>
                <th class="py-3 pr-4 font-medium">E-mail</th>
                <th class="py-3 pr-4 font-medium">Pets</th>
                <th class="py-3 pr-4 font-medium">Cidade</th>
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
                  <td class="py-3 pr-4">
                    <div class="flex items-center gap-3">
                      <span class="flex h-8 w-8 items-center justify-center rounded-full bg-success-100 text-xs font-semibold text-success-700 dark:bg-success-500/15 dark:text-success-400">
                        {{ row.nome.charAt(0) }}
                      </span>
                      <span class="font-medium text-heading">{{ row.nome }}</span>
                    </div>
                  </td>
                  <td class="py-3 pr-4 text-muted">{{ row.telefone }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.email }}</td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">{{ row.nPets }}</span>
                  </td>
                  <td class="py-3 pr-4">{{ row.cidade }}</td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="row.status === 'Ativo' ? 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'">{{ row.status }}</span>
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
                  <td colspan="8" class="py-8 text-center text-sm text-muted">Nenhum tutor encontrado.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </app-card>
    </div>
  `,
})
export class TutoresPageComponent implements OnInit {
  private ui = inject(UiService);

  search = '';
  statusFilter = '';
  selected = signal<string[]>([]);

  filtered = computed(() => {
    return TUTORES.filter((r) => {
      if (this.search && !r.nome.toLowerCase().includes(this.search.toLowerCase()) && !r.email.toLowerCase().includes(this.search.toLowerCase()) && !r.cidade.toLowerCase().includes(this.search.toLowerCase())) return false;
      if (this.statusFilter && r.status !== this.statusFilter) return false;
      return true;
    });
  });

  allSelected = computed(() => {
    const f = this.filtered();
    return f.length > 0 && f.every((r) => this.selected().includes(r.id));
  });

  ngOnInit() {
    this.ui.setPageTitle('Tutores');
  }

  toggleAll() {
    if (this.allSelected()) this.selected.set([]);
    else this.selected.set(this.filtered().map((r) => r.id));
  }

  toggleRow(id: string) {
    this.selected.update((arr) => (arr.includes(id) ? arr.filter((s) => s !== id) : [...arr, id]));
  }
}
