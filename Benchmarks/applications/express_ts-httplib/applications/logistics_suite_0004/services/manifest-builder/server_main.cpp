#include <cstdlib>
#include "httplib.h"

void build_manifest(const httplib::Request &, httplib::Response &);
void collect_batch(const httplib::Request &, httplib::Response &);
void collect_schedule(const httplib::Request &, httplib::Response &);
void summarize_profile(const httplib::Request &, httplib::Response &);
void archive_checkpoint(const httplib::Request &, httplib::Response &);
void archive_manifest(const httplib::Request &, httplib::Response &);
void prune_schedule(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/build_manifest", build_manifest},
    {"/collect_batch", collect_batch},
    {"/collect_schedule", collect_schedule},
    {"/summarize_profile", summarize_profile},
    {"/archive_checkpoint", archive_checkpoint},
    {"/archive_manifest", archive_manifest},
    {"/prune_schedule", prune_schedule},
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
