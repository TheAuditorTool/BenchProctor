#include <cstdlib>
#include "httplib.h"

void sync_warehouse(const httplib::Request &, httplib::Response &);
void format_policy(const httplib::Request &, httplib::Response &);
void compact_batch(const httplib::Request &, httplib::Response &);
void archive_bundle(const httplib::Request &, httplib::Response &);
void verify_ledger(const httplib::Request &, httplib::Response &);
void reconcile_reservation(const httplib::Request &, httplib::Response &);
void build_bundle(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/sync_warehouse", sync_warehouse},
    {"/format_policy", format_policy},
    {"/compact_batch", compact_batch},
    {"/archive_bundle", archive_bundle},
    {"/verify_ledger", verify_ledger},
    {"/reconcile_reservation", reconcile_reservation},
    {"/build_bundle", build_bundle},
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
