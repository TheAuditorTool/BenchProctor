#include <cstdlib>
#include "httplib.h"

void raise_escalation(const httplib::Request &, httplib::Response &);
void compact_schedule(const httplib::Request &, httplib::Response &);
void prune_profile(const httplib::Request &, httplib::Response &);
void reconcile_bundle(const httplib::Request &, httplib::Response &);
void build_macro(const httplib::Request &, httplib::Response &);
void annotate_report(const httplib::Request &, httplib::Response &);
void annotate_index(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/raise_escalation", raise_escalation},
    {"/compact_schedule", compact_schedule},
    {"/prune_profile", prune_profile},
    {"/reconcile_bundle", reconcile_bundle},
    {"/build_macro", build_macro},
    {"/annotate_report", annotate_report},
    {"/annotate_index", annotate_index},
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
