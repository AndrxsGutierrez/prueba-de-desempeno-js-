const endpointTasks = 'http://localhost:3000/reservations';


export async function getReserver(userId) {
    const url = userId ? `${endpointTasks}?userId=${userId}` : endpointTasks
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('No se pudo conectar con el servidor de tareas')
    }

    return response.json();
}


export async function getReserverForSession(session) {
    if (session?.roles?.includes("ADMIN")) {
        return getReserver()
    }
    return await getReserver(session.id)
}


export function canManageReserver(task, session) {
    if (!session) return false
    if (session.roles?.includes("ADMIN")) return true
    return task.userId === session.id
}

export async function createResever(task) {
    const response = await fetch(endpointTasks, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(task)
    });

    if (!response.ok) {
        throw new Error('No se pudo crear la tarea')
    }

    return response.json();
}

export async function deleteReserver(id) {
    const response = await fetch(`${endpointTasks}/${id}`, {
        method: "DELETE"
    }); 

    if (!response.ok) {
        throw new Error('No se pudo eliminar la tarea')
    }

    return response.json();
}

export async function getReserverById(id) {
    const response = await fetch(`${endpointTasks}/${id}`);

    if (!response.ok) {
        throw new Error('No se pudo obtener la tarea')
    }

    return response.json();
}


export async function updateReserver(id, task) {
    const response = await fetch(`${endpointTasks}/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(task)
    });

    if (!response.ok) {
        throw new Error('No se pudo actualizar la tarea')
    }

    return response.json();
}