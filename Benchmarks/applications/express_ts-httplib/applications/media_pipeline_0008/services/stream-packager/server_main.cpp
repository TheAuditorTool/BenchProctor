#include <cstdlib>
#include "httplib.h"

void build_manifest(const httplib::Request &, httplib::Response &);
void audit_manifest(const httplib::Request &, httplib::Response &);
void prune_checkpoint(const httplib::Request &, httplib::Response &);
void export_bundle(const httplib::Request &, httplib::Response &);
void archive_report(const httplib::Request &, httplib::Response &);
void publish_ledger(const httplib::Request &, httplib::Response &);
void render_batch(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/build_manifest", build_manifest},
    {"/audit_manifest", audit_manifest},
    {"/prune_checkpoint", prune_checkpoint},
    {"/export_bundle", export_bundle},
    {"/archive_report", archive_report},
    {"/publish_ledger", publish_ledger},
    {"/render_batch", render_batch},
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
