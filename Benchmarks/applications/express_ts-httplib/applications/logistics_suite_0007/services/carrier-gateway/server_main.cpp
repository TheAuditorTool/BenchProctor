#include <cstdlib>
#include "httplib.h"

void dispatch_carrier(const httplib::Request &, httplib::Response &);
void load_digest(const httplib::Request &, httplib::Response &);
void reconcile_record(const httplib::Request &, httplib::Response &);
void prune_summary(const httplib::Request &, httplib::Response &);
void fetch_summary(const httplib::Request &, httplib::Response &);
void rotate_schedule(const httplib::Request &, httplib::Response &);
void resolve_waybill(const httplib::Request &, httplib::Response &);
void resolve_index(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/dispatch_carrier", dispatch_carrier},
    {"/load_digest", load_digest},
    {"/reconcile_record", reconcile_record},
    {"/prune_summary", prune_summary},
    {"/fetch_summary", fetch_summary},
    {"/rotate_schedule", rotate_schedule},
    {"/resolve_waybill", resolve_waybill},
    {"/resolve_index", resolve_index},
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
