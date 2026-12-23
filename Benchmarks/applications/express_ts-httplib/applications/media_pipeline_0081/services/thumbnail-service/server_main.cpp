#include <cstdlib>
#include "httplib.h"

void render_thumbnail(const httplib::Request &, httplib::Response &);
void resolve_snapshot(const httplib::Request &, httplib::Response &);
void reconcile_snapshot(const httplib::Request &, httplib::Response &);
void normalize_receipt(const httplib::Request &, httplib::Response &);
void fetch_window(const httplib::Request &, httplib::Response &);
void verify_schedule(const httplib::Request &, httplib::Response &);
void summarize_report(const httplib::Request &, httplib::Response &);
void render_config(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/render_thumbnail", render_thumbnail},
    {"/resolve_snapshot", resolve_snapshot},
    {"/reconcile_snapshot", reconcile_snapshot},
    {"/normalize_receipt", normalize_receipt},
    {"/fetch_window", fetch_window},
    {"/verify_schedule/(.+)", verify_schedule},
    {"/summarize_report", summarize_report},
    {"/render_config", render_config},
};

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    for (const RouteEntry &route : kRoutes) svr.Post(route.path, route.handler);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
