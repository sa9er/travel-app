import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
    layout("routes/admin/admin-layout.tsx", [
        route('dashboard', "routes/admin/dashboard.tsx"),
        route('allUsers', "routes/admin/all-users.tsx")
    ])
] satisfies RouteConfig;