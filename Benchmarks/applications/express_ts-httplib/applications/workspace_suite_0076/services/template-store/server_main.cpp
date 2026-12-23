#include <cstdlib>
#include "httplib.h"

void apply_template(const httplib::Request &, httplib::Response &);
void resolve_profile(const httplib::Request &, httplib::Response &);
void reconcile_ledger(const httplib::Request &, httplib::Response &);
void publish_membership(const httplib::Request &, httplib::Response &);
void render_manifest(const httplib::Request &, httplib::Response &);
void enrich_policy(const httplib::Request &, httplib::Response &);
void fetch_digest(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/apply_template", apply_template},
    {"/resolve_profile", resolve_profile},
    {"/reconcile_ledger", reconcile_ledger},
    {"/publish_membership", publish_membership},
    {"/render_manifest", render_manifest},
    {"/enrich_policy", enrich_policy},
    {"/fetch_digest", fetch_digest},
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
