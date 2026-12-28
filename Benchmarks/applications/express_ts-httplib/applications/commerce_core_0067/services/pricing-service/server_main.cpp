#include <cstdlib>
#include "httplib.h"

void quote_price(const httplib::Request &, httplib::Response &);
void reconcile_manifest(const httplib::Request &, httplib::Response &);
void archive_fulfillment(const httplib::Request &, httplib::Response &);
void render_record(const httplib::Request &, httplib::Response &);
void compact_digest(const httplib::Request &, httplib::Response &);
void publish_threshold(const httplib::Request &, httplib::Response &);
void rotate_profile(const httplib::Request &, httplib::Response &);
void audit_summary(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/quote_price", quote_price},
    {"/reconcile_manifest", reconcile_manifest},
    {"/archive_fulfillment", archive_fulfillment},
    {"/render_record", render_record},
    {"/compact_digest", compact_digest},
    {"/publish_threshold", publish_threshold},
    {"/rotate_profile", rotate_profile},
    {"/audit_summary", audit_summary},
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
