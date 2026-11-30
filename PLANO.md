# Plano de Desenvolvimento — Planejamento Financeiro Pessoal (Web)

Plano para transformar a planilha `Planejamento_Financeiro_Pessoal-v3.xlsx` em uma aplicação web.

---

## 1. O que a planilha faz

| Aba | Função | Vira no sistema |
|---|---|---|
| **Lançamentos** | Registro de receitas e despesas: data, tipo, categoria, valor, forma de pagamento, descrição e status (Pago/Pendente). O mês e o bloco 50-30-20 são preenchidos automaticamente. | Tabela `transactions` com tela de cadastro e listagem |
| **Resumo & Orçamento** | Filtro por mês (ou "Todos"). Indicadores principais (renda, despesas, saldo livre, taxa de poupança) e comparação do real com a regra 50-30-20. Orçamento por categoria (13 categorias) com semáforo: estourado (>100%), atenção (≥85%), ok. | Dashboard mensal + cadastro de categorias e orçamentos |
| **Visão Anual** | Matriz categoria × mês (Jan–Dez), com total, média, saldo livre, taxa de poupança e saldo acumulado no ano. | Relatório anual em tabela e gráfico |
| **Dívidas & Parcelas** | Credor, saldo, juros ao mês, parcela e parcelas restantes. Prioridade: ≥5% a.m. é crítica, >0 é moderada, 0 é sem juros. | Módulo de dívidas |
| **Reserva & Metas** | Reserva de emergência = custo essencial × meses de segurança, com progresso e prazo calculado pelo aporte mensal. Metas livres (alvo, atual, aporte, meses restantes). | Módulo de metas |

### Categorias e orçamentos atuais

| Categoria | Bloco | Orçamento (R$) |
|---|---|---|
| Aluguel / Prestação | Essenciais (50%) | 2.500 |
| Condomínio e IPTU | Essenciais (50%) | 900 |
| Energia Elétrica (Luz) | Essenciais (50%) | 220 |
| Água e Saneamento | Essenciais (50%) | 110 |
| Gás | Essenciais (50%) | 90 |
| Internet e Telefonia | Essenciais (50%) | 180 |
| Supermercado e Feira | Essenciais (50%) | 850 |
| Transporte e Combustível | Essenciais (50%) | 450 |
| Saúde, Farmácia e Academia | Essenciais (50%) | 400 |
| Restaurantes, Delivery e Lazer | Estilo de Vida (30%) | 700 |
| Assinaturas, Compras e Cuidados | Estilo de Vida (30%) | 450 |
| Parcelamentos e Dívidas | Poupança/Dívidas (20%) | 400 |
| Aportes Reserva / Investimentos | Poupança/Dívidas (20%) | 1.750 |

Formas de pagamento: PIX / Transferência, Cartão de Crédito, Cartão de Débito, Boleto / Débito, Dinheiro, Transferência Automática.

### Regras a decidir antes de programar

- A receita só conta se o status for "Pago/Recebido"; a despesa conta mesmo quando está "Pendente". Parece inconsistente.
- O realizado do bloco de 20% soma o **saldo livre** do mês (o que não foi gasto é tratado como poupado).
- No modo "Todos", o orçamento mensal é multiplicado por 12.
- O mês é guardado só como "Nov", sem o ano. No sistema, o filtro deve usar ano e mês.
- A ligação entre categoria e bloco 50-30-20 está fixa na planilha. No sistema deve ser um campo editável da categoria.

---

## 2. Stack sugerida

| Camada | Escolha | Por quê |
|---|---|---|
| Framework | **Next.js (App Router) + TypeScript** | Front e back no mesmo projeto; Server Actions resolvem o CRUD sem API separada. |
| Interface | **Tailwind CSS + shadcn/ui** | Tabelas, formulários e diálogos prontos, com visual profissional. |
| Gráficos | **Recharts** | Barras por mês, rosca do 50-30-20, barras de progresso das metas. |
| Banco | **PostgreSQL** (Supabase ou Neon) | Dados relacionais; `GROUP BY` substitui os `SUMIFS`. |
| ORM | **Drizzle** (ou Prisma) | Tipagem de ponta a ponta e migrations. |
| Login | **Supabase Auth** ou **Auth.js** | Cada usuário vê só os próprios dados. |
| Validação | **Zod + React Hook Form** | |
| Importação | **SheetJS (xlsx)** | Importa os lançamentos já existentes na planilha. |
| Testes | **Vitest** (cálculos) + **Playwright** (fluxos de tela) | |
| Deploy | **Vercel** + banco gerenciado | Planos gratuitos bastam para começar. |

Valores monetários guardados em **centavos (inteiro)** para evitar erro de arredondamento.

**Alternativa:** se for desejado também um app de celular, dá para usar Expo (com react-native-web) e Supabase como backend.

---

## 3. Modelo de dados

```
users            (id, nome, email)
categories       (id, user_id, nome, bloco: ESSENCIAL|ESTILO_VIDA|POUPANCA_DIVIDA, ativo)
budgets          (id, user_id, category_id, valor_mensal_cents, vigente_desde)
transactions     (id, user_id, data, tipo: RECEITA|DESPESA, category_id, valor_cents,
                  forma_pagamento, descricao, status: PAGO|PENDENTE)
debts            (id, user_id, credor, saldo_cents, juros_am, parcela_cents,
                  parcelas_restantes, estrategia)
goals            (id, user_id, nome, alvo_cents, atual_cents, aporte_mensal_cents,
                  tipo: RESERVA|META)
settings         (user_id, meses_reserva, pct_essencial=50, pct_estilo=30, pct_poupanca=20)
```

Bloco, mês, prioridade e progresso são **calculados**, não guardados. Os percentuais 50/30/20 ficam configuráveis.

---

## 4. Plano por fases

### Fase 0 — Base (1 semana)
- [ ] Repositório Next.js com TypeScript, ESLint, Tailwind e shadcn
- [ ] Banco, ORM, migrations e seed com as 13 categorias e orçamentos da planilha
- [ ] Login e layout com menu lateral (Dashboard, Lançamentos, Anual, Dívidas, Metas, Configurações)

### Fase 1 — Lançamentos (1 a 2 semanas)
- [ ] Cadastro, edição e exclusão com validação
- [ ] Lista com filtros (mês/ano, tipo, categoria, status), busca e paginação
- [ ] Marcar como pago; duplicar lançamento recorrente
- [ ] Importar a planilha .xlsx (aba Lançamentos)

### Fase 2 — Dashboard mensal (1 a 2 semanas)
- [ ] Seletor de mês/ano, com opção "ano inteiro"
- [ ] 4 indicadores: renda líquida, despesas, saldo livre, taxa de poupança (meta ≥ 20%)
- [ ] Diagnóstico 50-30-20: teto, realizado, % da renda, status e gráfico
- [ ] Orçamento por categoria com semáforo e barra de consumo
- [ ] Cálculos em `lib/finance/*.ts`, testados com Vitest contra os números da planilha

### Fase 3 — Visão anual (1 semana)
- [ ] Matriz categoria × mês com totais, média, saldo e taxa de poupança
- [ ] Gráfico receita × despesa e linha do saldo acumulado
- [ ] Exportar CSV/XLSX

### Fase 4 — Dívidas e metas (1 semana)
- [ ] Cadastro de dívidas com prioridade automática, total comprometido e juros médio
- [ ] Reserva de emergência pelo custo essencial médio, com progresso e prazo
- [ ] Metas com barra de progresso e previsão de conclusão

### Fase 5 — Acabamento (1 semana)
- [ ] Modo escuro, layout para celular (PWA instalável), acessibilidade
- [ ] Testes de ponta a ponta com Playwright (cadastrar lançamento → ver no dashboard)
- [ ] Deploy na Vercel e CI no GitHub Actions (lint, testes, build)

### Ideias para depois
- Lançamentos recorrentes automáticos
- Importar extrato bancário (OFX/CSV)
- Alertas de orçamento por e-mail
- Simulador de quitação de dívidas (bola de neve × avalanche)

**Total estimado:** 6 a 8 semanas para uma pessoa.

---

## 5. Estrutura de pastas

```
src/
  app/(auth)/login
  app/(app)/dashboard | lancamentos | anual | dividas | metas | config
  components/ui        (shadcn)
  components/charts
  lib/db               (schema, client)
  lib/finance          (cálculos puros + testes)
  lib/import           (leitura do xlsx)
  server/actions       (server actions por módulo)
```

---

## 6. Decisões pendentes

- [ ] Despesa "Pendente" conta no realizado?
- [ ] Usar este repositório ou criar um novo? (este repo hoje contém o app da escola)
- [ ] Banco: Supabase ou Neon?
