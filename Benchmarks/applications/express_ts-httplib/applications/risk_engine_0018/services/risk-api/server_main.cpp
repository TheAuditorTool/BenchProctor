#include <cstdlib>
#include "httplib.h"

void score_risk(const httplib::Request &, httplib::Response &);
void load_rule(const httplib::Request &, httplib::Response &);
void resolve_snapshot(const httplib::Request &, httplib::Response &);
void merge_decision(const httplib::Request &, httplib::Response &);
void merge_case(const httplib::Request &, httplib::Response &);
void compact_digest(const httplib::Request &, httplib::Response &);
void compact_schedule(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/score_risk", score_risk},
    {"/load_rule", load_rule},
    {"/resolve_snapshot", resolve_snapshot},
    {"/merge_decision", merge_decision},
    {"/merge_case", merge_case},
    {"/compact_digest", compact_digest},
    {"/compact_schedule", compact_schedule},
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
