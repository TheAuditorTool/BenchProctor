#include <cstdlib>
#include "httplib.h"

void build_statement(const httplib::Request &, httplib::Response &);
void format_summary(const httplib::Request &, httplib::Response &);
void load_checkpoint(const httplib::Request &, httplib::Response &);
void annotate_summary(const httplib::Request &, httplib::Response &);
void enrich_snapshot(const httplib::Request &, httplib::Response &);
void audit_window(const httplib::Request &, httplib::Response &);
void verify_statement(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/build_statement", build_statement},
    {"/format_summary", format_summary},
    {"/load_checkpoint", load_checkpoint},
    {"/annotate_summary", annotate_summary},
    {"/enrich_snapshot", enrich_snapshot},
    {"/audit_window", audit_window},
    {"/verify_statement", verify_statement},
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
