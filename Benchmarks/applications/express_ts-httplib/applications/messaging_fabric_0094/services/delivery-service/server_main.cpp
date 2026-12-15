#include <cstdlib>
#include "httplib.h"

void dispatch_delivery(const httplib::Request &, httplib::Response &);
void validate_policy(const httplib::Request &, httplib::Response &);
void render_delivery(const httplib::Request &, httplib::Response &);
void collect_index(const httplib::Request &, httplib::Response &);
void export_index(const httplib::Request &, httplib::Response &);
void reconcile_record(const httplib::Request &, httplib::Response &);
void prune_summary(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/dispatch_delivery", dispatch_delivery},
    {"/validate_policy", validate_policy},
    {"/render_delivery", render_delivery},
    {"/collect_index", collect_index},
    {"/export_index", export_index},
    {"/reconcile_record", reconcile_record},
    {"/prune_summary", prune_summary},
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
