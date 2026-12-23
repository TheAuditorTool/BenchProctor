#include <cstdlib>
#include "httplib.h"

void manage_subscription(const httplib::Request &, httplib::Response &);
void enrich_threshold(const httplib::Request &, httplib::Response &);
void compact_digest(const httplib::Request &, httplib::Response &);
void audit_manifest(const httplib::Request &, httplib::Response &);
void load_checkpoint(const httplib::Request &, httplib::Response &);
void load_digest(const httplib::Request &, httplib::Response &);
void normalize_subscription(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/manage_subscription", manage_subscription},
    {"/enrich_threshold", enrich_threshold},
    {"/compact_digest/(.+)", compact_digest},
    {"/audit_manifest", audit_manifest},
    {"/load_checkpoint", load_checkpoint},
    {"/load_digest", load_digest},
    {"/normalize_subscription", normalize_subscription},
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
