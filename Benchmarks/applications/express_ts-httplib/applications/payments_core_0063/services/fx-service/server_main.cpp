#include <cstdlib>
#include "httplib.h"

void convert_fx(const httplib::Request &, httplib::Response &);
void rotate_batch(const httplib::Request &, httplib::Response &);
void load_roster(const httplib::Request &, httplib::Response &);
void audit_dispute(const httplib::Request &, httplib::Response &);
void resolve_config(const httplib::Request &, httplib::Response &);
void annotate_checkpoint(const httplib::Request &, httplib::Response &);
void render_receipt(const httplib::Request &, httplib::Response &);
void reconcile_snapshot(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/convert_fx", convert_fx},
    {"/rotate_batch", rotate_batch},
    {"/load_roster", load_roster},
    {"/audit_dispute", audit_dispute},
    {"/resolve_config", resolve_config},
    {"/annotate_checkpoint", annotate_checkpoint},
    {"/render_receipt", render_receipt},
    {"/reconcile_snapshot", reconcile_snapshot},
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
