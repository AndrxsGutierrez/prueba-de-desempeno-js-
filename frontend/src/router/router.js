import { notFound, routes } from "./routes";
import { getSession } from "../services/auth.service";
import { alertError } from "../utils/alerts";


export function navigate(path) {
    window.history.pushState({}, "", path);
    renderRoute();
}

export function renderRoute() {
    const app = document.getElementById("app")


    const currentPath = window.location.pathname
    const route = routes[currentPath] ?? { render: notFound }
    const session = getSession()

    
    if (route.redirectIfAuthenticated && session) {
        window.history.replaceState({}, "", "/dashboard")
        renderRoute() 
        return
    }

    if (route.requiresAuth && !session) {
        window.history.replaceState({}, "", "/login")
        renderRoute()
        return
    }

    if (route.allowedRoles && !route.allowedRoles.some(role => session.roles?.includes(role))) {
        window.history.replaceState({}, "", "/dashboard")
        alertError("No tienes permiso para acceder a esta página")
        renderRoute()
        return
    }

    app.innerHTML = route.render()

    if (route.setup) {
        route.setup()
    }
}

export function initRouter() {
    document.addEventListener("click", (e) => {
        
        const link = e.target.closest("a")

        if (!link) return

        const href = link.getAttribute("href")

        
        if (!href || !href.startsWith("/")) return

        e.preventDefault()
        navigate(href)
    })


    window.addEventListener("popstate", renderRoute)

    renderRoute()
}