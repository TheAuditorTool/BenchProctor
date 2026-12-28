#include <cstdlib>
#include "httplib.h"

void route_alert(const httplib::Request &, httplib::Response &);
void summarize_summary(const httplib::Request &, httplib::Response &);
void archive_policy(const httplib::Request &, httplib::Response &);
void annotate_manifest(const httplib::Request &, httplib::Response &);
void compact_alert(const httplib::Request &, httplib::Response &);
void normalize_threshold(const httplib::Request &, httplib::Response &);
void rotate_bundle(const httplib::Request &, httplib::Response &);
void validate_ledger(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/route_alert", route_alert},
    {"/summarize_summary", summarize_summary},
    {"/archive_policy", archive_policy},
    {"/annotate_manifest", annotate_manifest},
    {"/compact_alert", compact_alert},
    {"/normalize_threshold", normalize_threshold},
    {"/rotate_bundle", rotate_bundle},
    {"/validate_ledger", validate_ledger},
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
