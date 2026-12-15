#include <cstdlib>
#include "httplib.h"

void route_alert(const httplib::Request &, httplib::Response &);
void merge_ledger(const httplib::Request &, httplib::Response &);
void summarize_manifest(const httplib::Request &, httplib::Response &);
void annotate_receipt(const httplib::Request &, httplib::Response &);
void rotate_digest(const httplib::Request &, httplib::Response &);
void annotate_alert(const httplib::Request &, httplib::Response &);
void audit_trace(const httplib::Request &, httplib::Response &);
void normalize_config(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/route_alert", route_alert},
    {"/merge_ledger", merge_ledger},
    {"/summarize_manifest", summarize_manifest},
    {"/annotate_receipt", annotate_receipt},
    {"/rotate_digest", rotate_digest},
    {"/annotate_alert", annotate_alert},
    {"/audit_trace", audit_trace},
    {"/normalize_config", normalize_config},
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
