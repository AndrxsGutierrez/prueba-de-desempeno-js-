export function renderReserver() {
  return `
    <header class="border-b border-blue-100 bg-white/90 backdrop-blur">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a class="text-xl font-black text-blue-900" href="/dashboard">CINE RIWI</a>
        <nav class="hidden gap-3 md:flex">
          <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-700" href="/dashboard">Dashboard</a>
          <a class="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white" href="/reserver">Reservations</a>
          <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-700" href="/admin">Admin</a>
        </nav>
      </div>
    </header>

    <main class="mx-auto max-w-6xl px-6 py-10">
      <section class="flex flex-col gap-4 rounded-[2rem] bg-blue-600 px-8 py-10 text-white md:flex-row md:items-end md:justify-between">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-100"></p>
          <h1 id="tasks-title" class="mt-3 text-4xl font-black tracking-tight">Reservations</h1>
          <p class="mt-4 max-w-2xl text-blue-50">editar y eliminar las reservaciones.</p>
        </div>
        <a class="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-bold text-blue-700 hover:bg-blue-50" href="/reserver-form">
          Create reservation
        </a>
      </section>

      <section  id="reservers" class="mt-8 grid gap-4">
      </section>
    </main>
    `;
}

import { getReserver, getReserverForSession, deleteReserver,getReserverById, canManageReserver } from "../services/reserver.service.js";
import { getSession } from "../services/auth.service.js";
import { alertError, alertSuccess, alertConfirm } from "../utils/alerts.js";
import { navigate } from "../router/router.js";

export async function setupReserver() {
  const session = getSession();
  const isAdmin = session?.roles?.includes("ADMIN");
  const reservers = await getReserver();
  console.log(reservers)
  const reserverContainer = document.getElementById("reservers");

  if (isAdmin) {
    document.getElementById("tasks-title").textContent = "Todas las reservaciones";
  }

  function showReserver() {
    reserverContainer.innerHTML = "";
    reservers.forEach((reserver) => {
      reserverContainer.innerHTML += `
       <article class="rounded-3xl border border-blue-100 bg-white p-6 shadow-lg shadow-blue-50">
          <div class="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p class="text-xs font-bold uppercase tracking-[0.25em] text-blue-600">${reserver.status}</p>
              <h2 class="mt-2 text-2xl font-bold text-slate-900">${reserver.funtion}</h2>
              <p class="mt-3 max-w-2xl text-slate-600">Number of tickets - ${reserver.quantity}</p>
              <p class="mt-3 max-w-2xl text-slate-600">${reserver.date}</p>
              
            </div>
            <div class="flex gap-3">
              <button class="btn_edit rounded-full border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50" id="btnEdit" data-id="${reserver.id}" >Editar</button>
              <button class="btn_delete rounded-full border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50" id="btnDelete" data-id="${reserver.id}">Eliminar</button>
            </div>
          </div>
        </article>`;
    });
  }

  showReserver();


  reserverContainer.addEventListener("click", async (e) => {
    if (e.target.closest(".btn_delete")) {
      const id = e.target.closest(".btn_delete").dataset.id;
      // Volvemos a pedir la tarea al API para validar permisos con datos actuales, no solo el id del DOM.
      const reserver = await getReserverById(id);


      const result = await alertConfirm();
      if (result.isConfirmed) {
        await deleteReserver(id);
        alertSuccess("Tarea eliminada correctamente");
        navigate("/reserver");
      }
    }

    if (e.target.closest(".btn_edit")) {
      const id = e.target.closest(".btn_edit").dataset.id;
      const reserver = await getReserverById(id);

      if (!canManageReserver(reserver, session)) {
        alertError("No tienes permiso para editar esta tarea");
        return;
      }

      navigate(`/task-form?id=${id}`);
    }
  });
}