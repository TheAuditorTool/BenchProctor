#include <cstdlib>
#include "httplib.h"

void build_manifest(const httplib::Request &, httplib::Response &);
void collect_checkpoint(const httplib::Request &, httplib::Response &);
void prune_manifest(const httplib::Request &, httplib::Response &);
void fetch_threshold(const httplib::Request &, httplib::Response &);
void publish_digest(const httplib::Request &, httplib::Response &);
void verify_label(const httplib::Request &, httplib::Response &);
void compact_record(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/build_manifest", build_manifest},
    {"/collect_checkpoint/(.+)", collect_checkpoint},
    {"/prune_manifest", prune_manifest},
    {"/fetch_threshold", fetch_threshold},
    {"/publish_digest", publish_digest},
    {"/verify_label", verify_label},
    {"/compact_record", compact_record},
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
