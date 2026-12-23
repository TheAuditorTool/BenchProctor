#include <cstdlib>
#include "httplib.h"

void ship_log(const httplib::Request &, httplib::Response &);
void export_report(const httplib::Request &, httplib::Response &);
void resolve_trace(const httplib::Request &, httplib::Response &);
void compact_index(const httplib::Request &, httplib::Response &);
void archive_header(const httplib::Request &, httplib::Response &);
void summarize_sample(const httplib::Request &, httplib::Response &);
void annotate_schedule(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/ship_log", ship_log},
    {"/export_report", export_report},
    {"/resolve_trace", resolve_trace},
    {"/compact_index", compact_index},
    {"/archive_header", archive_header},
    {"/summarize_sample", summarize_sample},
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
