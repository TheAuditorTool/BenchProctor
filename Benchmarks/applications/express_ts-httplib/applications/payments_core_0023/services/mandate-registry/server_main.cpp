#include <cstdlib>
#include "httplib.h"

void register_mandate(const httplib::Request &, httplib::Response &);
void build_digest(const httplib::Request &, httplib::Response &);
void reconcile_bundle(const httplib::Request &, httplib::Response &);
void render_config(const httplib::Request &, httplib::Response &);
void reconcile_header(const httplib::Request &, httplib::Response &);
void load_roster(const httplib::Request &, httplib::Response &);
void annotate_digest(const httplib::Request &, httplib::Response &);
void audit_manifest(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/register_mandate", register_mandate},
    {"/build_digest", build_digest},
    {"/reconcile_bundle", reconcile_bundle},
    {"/render_config", render_config},
    {"/reconcile_header/(.+)", reconcile_header},
    {"/load_roster", load_roster},
    {"/annotate_digest", annotate_digest},
    {"/audit_manifest", audit_manifest},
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
