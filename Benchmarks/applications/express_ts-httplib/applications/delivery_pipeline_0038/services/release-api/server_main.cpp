#include <cstdlib>
#include "httplib.h"

void cut_release(const httplib::Request &, httplib::Response &);
void audit_threshold(const httplib::Request &, httplib::Response &);
void annotate_release(const httplib::Request &, httplib::Response &);
void format_ledger(const httplib::Request &, httplib::Response &);
void audit_checkpoint(const httplib::Request &, httplib::Response &);
void resolve_bundle(const httplib::Request &, httplib::Response &);
void annotate_schedule(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/cut_release", cut_release},
    {"/audit_threshold", audit_threshold},
    {"/annotate_release", annotate_release},
    {"/format_ledger", format_ledger},
    {"/audit_checkpoint", audit_checkpoint},
    {"/resolve_bundle", resolve_bundle},
    {"/annotate_schedule", annotate_schedule},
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
