#include <cstdlib>
#include "httplib.h"

void request_approval(const httplib::Request &, httplib::Response &);
void normalize_digest(const httplib::Request &, httplib::Response &);
void export_batch(const httplib::Request &, httplib::Response &);
void audit_canary(const httplib::Request &, httplib::Response &);
void archive_threshold(const httplib::Request &, httplib::Response &);
void render_report(const httplib::Request &, httplib::Response &);
void collect_header(const httplib::Request &, httplib::Response &);
void format_bundle(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/request_approval", request_approval},
    {"/normalize_digest", normalize_digest},
    {"/export_batch", export_batch},
    {"/audit_canary", audit_canary},
    {"/archive_threshold", archive_threshold},
    {"/render_report", render_report},
    {"/collect_header", collect_header},
    {"/format_bundle", format_bundle},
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
