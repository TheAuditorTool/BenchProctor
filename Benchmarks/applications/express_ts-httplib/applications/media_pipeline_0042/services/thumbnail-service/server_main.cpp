#include <cstdlib>
#include "httplib.h"

void render_thumbnail(const httplib::Request &, httplib::Response &);
void export_receipt(const httplib::Request &, httplib::Response &);
void build_ledger(const httplib::Request &, httplib::Response &);
void archive_manifest(const httplib::Request &, httplib::Response &);
void load_policy(const httplib::Request &, httplib::Response &);
void build_header(const httplib::Request &, httplib::Response &);
void merge_snapshot(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/render_thumbnail", render_thumbnail},
    {"/export_receipt", export_receipt},
    {"/build_ledger", build_ledger},
    {"/archive_manifest", archive_manifest},
    {"/load_policy", load_policy},
    {"/build_header", build_header},
    {"/merge_snapshot", merge_snapshot},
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
