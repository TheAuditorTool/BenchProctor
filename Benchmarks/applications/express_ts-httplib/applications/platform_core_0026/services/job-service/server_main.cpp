#include <cstdlib>
#include "httplib.h"

void schedule_job(const httplib::Request &, httplib::Response &);
void rotate_policy(const httplib::Request &, httplib::Response &);
void fetch_checkpoint(const httplib::Request &, httplib::Response &);
void prune_batch(const httplib::Request &, httplib::Response &);
void resolve_index(const httplib::Request &, httplib::Response &);
void publish_window(const httplib::Request &, httplib::Response &);
void annotate_tenant(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/schedule_job", schedule_job},
    {"/rotate_policy", rotate_policy},
    {"/fetch_checkpoint", fetch_checkpoint},
    {"/prune_batch", prune_batch},
    {"/resolve_index", resolve_index},
    {"/publish_window", publish_window},
    {"/annotate_tenant", annotate_tenant},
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
