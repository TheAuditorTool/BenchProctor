#include <cstdlib>
#include "httplib.h"

void track_presence(const httplib::Request &, httplib::Response &);
void verify_membership(const httplib::Request &, httplib::Response &);
void prune_threshold(const httplib::Request &, httplib::Response &);
void enrich_membership(const httplib::Request &, httplib::Response &);
void reconcile_summary(const httplib::Request &, httplib::Response &);
void compact_comment(const httplib::Request &, httplib::Response &);
void export_profile(const httplib::Request &, httplib::Response &);
void normalize_roster(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/track_presence", track_presence},
    {"/verify_membership", verify_membership},
    {"/prune_threshold", prune_threshold},
    {"/enrich_membership", enrich_membership},
    {"/reconcile_summary", reconcile_summary},
    {"/compact_comment", compact_comment},
    {"/export_profile", export_profile},
    {"/normalize_roster", normalize_roster},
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
