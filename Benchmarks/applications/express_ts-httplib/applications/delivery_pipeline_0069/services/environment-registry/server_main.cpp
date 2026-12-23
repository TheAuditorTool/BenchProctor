#include <cstdlib>
#include "httplib.h"

void register_environment(const httplib::Request &, httplib::Response &);
void verify_canary(const httplib::Request &, httplib::Response &);
void resolve_header(const httplib::Request &, httplib::Response &);
void fetch_summary(const httplib::Request &, httplib::Response &);
void reconcile_summary(const httplib::Request &, httplib::Response &);
void export_record(const httplib::Request &, httplib::Response &);
void build_report(const httplib::Request &, httplib::Response &);
void prune_threshold(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/register_environment", register_environment},
    {"/verify_canary/(.+)", verify_canary},
    {"/resolve_header", resolve_header},
    {"/fetch_summary", fetch_summary},
    {"/reconcile_summary", reconcile_summary},
    {"/export_record", export_record},
    {"/build_report", build_report},
    {"/prune_threshold", prune_threshold},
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
