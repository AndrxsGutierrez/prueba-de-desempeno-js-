import { renderLogin, setupLogin } from "../views/login";
import { renderDashboard, setupDashboard } from "../views/dashboard";
import { renderReserver, setupReserver } from "../views/reserver";
import { notFoundView } from "../views/notFound";
import { renderReserverForm, setupReserverForm } from "../views/reserver-form";

export const routes = {
    "/" : {   
    render: renderLogin,
    setup: setupLogin,
    requiresAuth: false,
    redirectIfAuthenticated: true,
    },
    "/dashboard": {
    render: renderDashboard,
    setup: setupDashboard,
    requiresAuth: true,
    },
    "/reserver": {
    render: renderReserver,
    setup: setupReserver,
    requiresAuth: true,
    },
    "/reserver-form": {
    render: renderReserverForm,
    setup: setupReserverForm,
    requiresAuth: true,
    }
}

export const notFound = notFoundView