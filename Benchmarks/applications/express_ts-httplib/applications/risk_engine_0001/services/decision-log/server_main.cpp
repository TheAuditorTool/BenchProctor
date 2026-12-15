#include <cstdlib>
#include "httplib.h"

void record_decision(const httplib::Request &, httplib::Response &);
void archive_record(const httplib::Request &, httplib::Response &);
void build_policy(const httplib::Request &, httplib::Response &);
void fetch_index(const httplib::Request &, httplib::Response &);
void audit_index(const httplib::Request &, httplib::Response &);
void collect_rule(const httplib::Request &, httplib::Response &);
void prune_header(const httplib::Request &, httplib::Response &);
void prune_threshold(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/record_decision", record_decision},
    {"/archive_record", archive_record},
    {"/build_policy", build_policy},
    {"/fetch_index", fetch_index},
    {"/audit_index", audit_index},
    {"/collect_rule", collect_rule},
    {"/prune_header", prune_header},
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
