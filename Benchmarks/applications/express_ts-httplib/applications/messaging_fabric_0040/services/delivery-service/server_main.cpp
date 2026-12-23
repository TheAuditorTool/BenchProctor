#include <cstdlib>
#include "httplib.h"

void dispatch_delivery(const httplib::Request &, httplib::Response &);
void publish_roster(const httplib::Request &, httplib::Response &);
void normalize_bundle(const httplib::Request &, httplib::Response &);
void summarize_roster(const httplib::Request &, httplib::Response &);
void export_index(const httplib::Request &, httplib::Response &);
void reconcile_config(const httplib::Request &, httplib::Response &);
void annotate_policy(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/dispatch_delivery", dispatch_delivery},
    {"/publish_roster", publish_roster},
    {"/normalize_bundle", normalize_bundle},
    {"/summarize_roster", summarize_roster},
    {"/export_index", export_index},
    {"/reconcile_config", reconcile_config},
    {"/annotate_policy", annotate_policy},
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
