import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { getToken, getUser, isAdmin } from "../lib/auth.js";

export default function ArquitechLanding() {
  const nav = useNavigate();
  const token = getToken();
  const user = getUser();
  const isLogged = !!token;
  const userIsAdmin = isLogged && isAdmin(user);

  return (
    <div className="min-h-screen bg-white text-[#0E1014]">
      <style>{`
        @keyframes glow { 0%,100%{ opacity:.55; transform: translateY(0)} 50%{ opacity:.9; transform: translateY(-6px)} }
        .glow { animation: glow 6s ease-in-out infinite; }
      `}</style>

      {/* Subtle architectural background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(900px_600px_at_20%_10%,rgba(28,63,149,0.14),transparent_60%),radial-gradient(900px_600px_at_80%_15%,rgba(17,24,39,0.10),transparent_60%),linear-gradient(180deg,#ffffff,#f6f7fb)]" />
        <div className="absolute inset-0 opacity-[0.06] bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2232%22%20height=%2232%22%20viewBox=%220%200%2032%2032%22%3E%3Cg%20fill=%22none%22%20stroke=%22%23000000%22%20stroke-opacity=%220.35%22%3E%3Cpath%20d=%22M0%2016H32%22/%3E%3Cpath%20d=%22M16%200V32%22/%3E%3C/g%3E%3C/svg%3E')]" />
      </div>

      {/* Top nav */}
      <header className="sticky top-0 z-30 border-b border-black/10 bg-white/70 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-[#1C3F95] shadow-sm glow" />
              <div className="leading-tight">
                <div className="text-sm font-semibold tracking-wide">ARQUITECH</div>
                <div className="text-[11px] text-black/60">Implantação de lojas em shopping • Powered by Orkio</div>
              </div>
            </div>

            <nav className="hidden items-center gap-2 md:flex">
              <a href="#como" className="rounded-lg px-3 py-2 text-sm text-black/70 hover:bg-black/5">Como funciona</a>
              <a href="#modulos" className="rounded-lg px-3 py-2 text-sm text-black/70 hover:bg-black/5">Módulos</a>
              <a href="#faq" className="rounded-lg px-3 py-2 text-sm text-black/70 hover:bg-black/5">FAQ</a>
              {userIsAdmin && (
                <button
                  onClick={() => nav("/admin")}
                  className="ml-2 rounded-xl border border-black/15 bg-white px-3 py-2 text-sm hover:bg-black/5"
                >
                  Admin
                </button>
              )}
              {isLogged ? (
                <button
                  onClick={() => nav("/app")}
                  className="ml-2 rounded-xl bg-[#1C3F95] px-4 py-2 text-sm font-medium text-white shadow-sm hover:opacity-95"
                >
                  Abrir plataforma
                </button>
              ) : (
                <>
                  <Link to="/auth" className="ml-2 rounded-xl border border-black/15 bg-white px-3 py-2 text-sm hover:bg-black/5">
                    Entrar
                  </Link>
                  <Link to="/signup" className="rounded-xl bg-[#1C3F95] px-4 py-2 text-sm font-medium text-white shadow-sm hover:opacity-95">
                    Criar conta
                  </Link>
                </>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-10">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1 text-xs text-black/70">
              <span className="h-2 w-2 rounded-full bg-[#1C3F95]" />
              SaaS vertical • Shopping Centers
            </div>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              Controle total da implantação da sua loja em shopping.
            </h1>

            <p className="mt-4 text-base text-black/70 md:text-lg">
              Manual técnico → checklist automático → timeline de implantação.
              Menos retrabalho, menos risco, mais previsibilidade.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {isLogged ? (
                <button
                  onClick={() => nav("/app")}
                  className="rounded-2xl bg-[#1C3F95] px-6 py-3 text-sm font-medium text-white shadow-sm hover:opacity-95"
                >
                  Ir para a plataforma
                </button>
              ) : (
                <Link
                  to="/signup"
                  className="rounded-2xl bg-[#1C3F95] px-6 py-3 text-center text-sm font-medium text-white shadow-sm hover:opacity-95"
                >
                  Começar agora
                </Link>
              )}

              <a
                href="#como"
                className="rounded-2xl border border-black/15 bg-white px-6 py-3 text-center text-sm font-medium text-black/80 hover:bg-black/5"
              >
                Ver como funciona
              </a>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 text-xs text-black/60">
              <div className="rounded-2xl border border-black/10 bg-white p-3">
                <div className="text-sm font-semibold text-black">Checklist</div>
                <div className="mt-1">Aprovação técnica</div>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white p-3">
                <div className="text-sm font-semibold text-black">Timeline</div>
                <div className="mt-1">Prazos & marcos</div>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white p-3">
                <div className="text-sm font-semibold text-black">Risco</div>
                <div className="mt-1">Score 0–100</div>
              </div>
            </div>
          </div>

          {/* Hero card */}
          <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-black/60">Projeto</div>
                <div className="mt-1 text-lg font-semibold">Loja • Shopping Center</div>
              </div>
              <div className="rounded-full bg-black/5 px-3 py-1 text-xs text-black/70">Risco: Médio</div>
            </div>

            <div className="mt-5 space-y-3">
              <div className="rounded-2xl border border-black/10 p-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">Manual técnico</div>
                  <div className="text-xs text-black/60">PDF</div>
                </div>
                <div className="mt-2 h-2 w-full rounded-full bg-black/5">
                  <div className="h-2 w-[72%] rounded-full bg-[#1C3F95]" />
                </div>
                <div className="mt-2 text-xs text-black/60">Exigências extraídas e categorizadas</div>
              </div>

              <div className="rounded-2xl border border-black/10 p-4">
                <div className="text-sm font-medium">Pendências críticas</div>
                <ul className="mt-2 space-y-2 text-sm text-black/70">
                  <li className="flex items-center justify-between">
                    <span>Fachada • padrão do shopping</span>
                    <span className="text-xs rounded-full bg-black/5 px-2 py-0.5">Pendente</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Elétrica • quadro e cargas</span>
                    <span className="text-xs rounded-full bg-black/5 px-2 py-0.5">Em revisão</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Incêndio • documentação</span>
                    <span className="text-xs rounded-full bg-black/5 px-2 py-0.5">Ajuste</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-black/10 p-4">
                <div className="text-sm font-medium">Timeline</div>
                <div className="mt-3 flex items-center gap-2">
                  {["Briefing","Layout","Executivo","Complementares","Protocolo","Aprovação","Obra","Entrega"].map((s,i)=>(
                    <div key={s} className={"h-2 flex-1 rounded-full " + (i<3 ? "bg-[#1C3F95]" : "bg-black/5")} />
                  ))}
                </div>
                <div className="mt-2 text-xs text-black/60">Marcos padronizados para shopping</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="como" className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { n: "01", t: "Crie o projeto", d: "Cadastre marca, shopping, m², prazo e convide a equipe." },
            { n: "02", t: "Suba o manual", d: "Envie o manual técnico e documentos do shopping no projeto." },
            { n: "03", t: "Execute com controle", d: "Checklist + timeline + score de risco com recomendações." },
          ].map((x)=>(
            <div key={x.n} className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
              <div className="text-xs font-semibold text-black/60">{x.n}</div>
              <div className="mt-2 text-lg font-semibold">{x.t}</div>
              <div className="mt-2 text-sm text-black/70">{x.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Modules */}
      <section id="modulos" className="mx-auto max-w-6xl px-4 pb-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-black/60">MVP Premium</div>
            <h2 className="mt-2 text-2xl font-semibold">Três pilares, sem ruído.</h2>
            <p className="mt-2 text-sm text-black/70">Produtividade • Conformidade técnica • Gestão de implantação</p>
          </div>
          <div className="hidden md:block text-xs text-black/50">Powered by Orkio Core</div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            { t: "Checklist de aprovação", d: "Exigências por categoria, evidências, responsáveis e histórico." },
            { t: "Timeline de implantação", d: "Marcos padrão de shopping com status, bloqueios e alertas." },
            { t: "Risco & recomendações", d: "Score 0–100 com motivos claros e ações sugeridas." },
          ].map((x)=>(
            <div key={x.t} className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
              <div className="text-lg font-semibold">{x.t}</div>
              <div className="mt-2 text-sm text-black/70">{x.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-14">
        <div className="rounded-3xl border border-black/10 bg-[#0E1014] p-8 text-white shadow-sm">
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            <div>
              <h3 className="text-2xl font-semibold">Pronto para implantar com previsibilidade?</h3>
              <p className="mt-2 text-sm text-white/70">
                Comece com o MVP premium e evolua o fluxo com o Orkio por trás — sem perder rastreabilidade.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              {isLogged ? (
                <button onClick={() => nav("/app")} className="rounded-2xl bg-white px-6 py-3 text-center text-sm font-medium text-[#0E1014] hover:opacity-95">
                  Abrir plataforma
                </button>
              ) : (
                <Link to="/signup" className="rounded-2xl bg-white px-6 py-3 text-center text-sm font-medium text-[#0E1014] hover:opacity-95">
                  Criar conta
                </Link>
              )}
              <a href="mailto:contato@arquitech.app" className="rounded-2xl border border-white/20 bg-transparent px-6 py-3 text-center text-sm font-medium text-white hover:bg-white/10">
                Falar com a equipe
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-2xl font-semibold">Perguntas frequentes</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            { q: "Isso serve só para shopping?", a: "O MVP é ultra focado em shopping para entregar máxima previsibilidade. Expansões vêm por fases." },
            { q: "Precisa integrar Revit/AutoCAD?", a: "Não no começo. Você sobe documentos e o sistema organiza e valida. Integrações BIM entram depois." },
            { q: "Como funciona a equipe?", a: "O acesso segue a ACL do projeto (threads). Owner/admin/member/viewer com rastreabilidade." },
            { q: "O que é 'Powered by Orkio'?", a: "É o core de segurança, auditoria, agentes e dados. A Arquitech é a experiência vertical." },
          ].map((x)=>(
            <div key={x.q} className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold">{x.q}</div>
              <div className="mt-2 text-sm text-black/70">{x.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-black/10 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 text-xs text-black/60 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} Arquitech • Powered by Orkio</div>
          <div className="flex gap-3">
            <Link to="/orkio" className="hover:underline">Orkio</Link>
            <Link to="/auth" className="hover:underline">Entrar</Link>
            <Link to="/signup" className="hover:underline">Criar conta</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
