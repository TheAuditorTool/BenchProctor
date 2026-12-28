#include <cstdlib>
#include "httplib.h"

void build_manifest(const httplib::Request &, httplib::Response &);
void archive_bundle(const httplib::Request &, httplib::Response &);
void fetch_shipment(const httplib::Request &, httplib::Response &);
void compact_policy(const httplib::Request &, httplib::Response &);
void build_ledger(const httplib::Request &, httplib::Response &);
void audit_manifest(const httplib::Request &, httplib::Response &);
void audit_digest(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/build_manifest", build_manifest},
    {"/archive_bundle", archive_bundle},
    {"/fetch_shipment", fetch_shipment},
    {"/compact_policy", compact_policy},
    {"/build_ledger", build_ledger},
    {"/audit_manifest", audit_manifest},
    {"/audit_digest", audit_digest},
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
