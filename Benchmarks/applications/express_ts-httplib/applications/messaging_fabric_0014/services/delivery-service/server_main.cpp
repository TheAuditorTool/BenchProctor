#include <cstdlib>
#include "httplib.h"

void dispatch_delivery(const httplib::Request &, httplib::Response &);
void format_header(const httplib::Request &, httplib::Response &);
void archive_config(const httplib::Request &, httplib::Response &);
void render_report(const httplib::Request &, httplib::Response &);
void prune_digest(const httplib::Request &, httplib::Response &);
void enrich_index(const httplib::Request &, httplib::Response &);
void audit_manifest(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/dispatch_delivery", dispatch_delivery},
    {"/format_header", format_header},
    {"/archive_config", archive_config},
    {"/render_report", render_report},
    {"/prune_digest", prune_digest},
    {"/enrich_index", enrich_index},
    {"/audit_manifest", audit_manifest},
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
