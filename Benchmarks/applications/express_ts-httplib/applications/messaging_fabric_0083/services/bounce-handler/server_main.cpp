#include <cstdlib>
#include "httplib.h"

void record_bounce(const httplib::Request &, httplib::Response &);
void normalize_subscription(const httplib::Request &, httplib::Response &);
void compact_policy(const httplib::Request &, httplib::Response &);
void collect_delivery(const httplib::Request &, httplib::Response &);
void verify_roster(const httplib::Request &, httplib::Response &);
void compact_profile(const httplib::Request &, httplib::Response &);
void rotate_policy(const httplib::Request &, httplib::Response &);
void audit_report(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/record_bounce", record_bounce},
    {"/normalize_subscription", normalize_subscription},
    {"/compact_policy", compact_policy},
    {"/collect_delivery", collect_delivery},
    {"/verify_roster", verify_roster},
    {"/compact_profile", compact_profile},
    {"/rotate_policy/(.+)", rotate_policy},
    {"/audit_report", audit_report},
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
