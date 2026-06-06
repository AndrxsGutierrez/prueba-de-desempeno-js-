
export function renderReserverForm() {
  return `
    <header class="border-b border-blue-100 bg-white/90 backdrop-blur">
      <div class="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a class="text-xl font-black text-blue-900" href="/">CINE RIWI</a>
        <nav class="hidden gap-3 md:flex">
          <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-700" href="/dashboard">Dashboard</a>
          <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-700" href="/reserver">Reservations</a>
        
        </nav>
      </div>
    </header>

    <main class="mx-auto max-w-5xl px-6 py-10">
      <section class="rounded-[2rem] border border-blue-100 bg-white p-8 shadow-xl shadow-blue-50">
        <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Formulario</p>
        <h1 class="mt-3 text-4xl font-black tracking-tight text-slate-900">Crear o editar reservacion</h1>

        <form class="mt-8 grid gap-5">
          <div>
            <label class="mb-2 block text-sm font-medium text-slate-700" for="title">Funtion</label>
            <input id="funtion" type="text" placeholder="Ej. Preparar proyecto final" class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none" required />
          </div>
          <div>
            <label class="mb-2 block text-sm font-medium text-slate-700" for="title">Cantidad</label>
            <input id="cantidad" type="text" placeholder="Ej. Preparar proyecto final" class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none" required />
          </div>

          <div class="grid gap-5 md:grid-cols-2">
            <div>
              <label class="mb-2 block text-sm font-medium text-slate-700" for="status">Estado</label>
              <select id="status" class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-slate-900 focus:border-blue-400 focus:outline-none">
                <option>Pendiente</option>
                <option>Confirmada</option>
                <option>Cancelada</option>
              </select>
            </div>
            <div>
              <label class="mb-2 block text-sm font-medium text-slate-700" for="date">Fecha</label>
              <input id="date" type="date" class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-slate-900 focus:border-blue-400 focus:outline-none" required />
            </div>
          </div>

          <div class="flex flex-col gap-3 pt-2 sm:flex-row">
            <button class="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-500" type="submit">Guardar</button>
            <a class="inline-flex items-center justify-center rounded-2xl border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-blue-700 hover:bg-blue-50" href="/tasks">Cancelar</a>
          </div>
        </form>
      </section>
    </main>
    `;
}

import { createResever, getReserverForSession, deleteReserver,getReserverById, canManageReserver, updateReserver } from "../services/reserver.service.js";
import { getSession } from "../services/auth.service.js";
import { alertSuccess, alertError } from "../utils/alerts.js";
import { navigate } from "../router/router";

export async function setupReserverForm() {
  const session = getSession();
  const form = document.querySelector("form");

  const funtion = document.getElementById("funtion");
  const status = document.getElementById("status");
  const quantity = document.getElementById("cantidad");
  const date = document.getElementById("date");
  const submitBtn = form.querySelector('button[type="submit"]');
  const heading = document.querySelector("main h1");

  const params = new URLSearchParams(window.location.search);
  const taskId = params.get("id");

  if (taskId) {
    heading.textContent = "Editar tarea";
    submitBtn.textContent = "Actualizar tarea";

    const task = await getReserverById(taskId);

    if (!canManageReserver(task, session)) {
      alertError("No tienes permiso para editar esta tarea");
      navigate("/tasks");
      return;
    }

    funtion.value = task.title;
    description.value = task.description;
    status.value = task.status;
    date.value = task.dueDate;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const taskData = {
        funtion: funtion.value.trim(),
        quantity: quantity.value.trim(),
        status: status.value,
        date: date.value,
      };

    if (taskId) {
        await updateReserver(taskId, taskData);
        alertSuccess("Tarea actualizada exitosamente");
    } else {
        // userId vincula la tarea al usuario logueado para filtrar después con ?userId=
        await createResever({ ...taskData, userId: session.id });
        alertSuccess("Tarea creada exitosamente");
    }

      navigate("/tasks");
    });
  }
}