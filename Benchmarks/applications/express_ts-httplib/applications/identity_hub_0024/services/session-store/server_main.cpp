#include <cstdlib>
#include "httplib.h"

void create_session(const httplib::Request &, httplib::Response &);
void reconcile_index(const httplib::Request &, httplib::Response &);
void load_summary(const httplib::Request &, httplib::Response &);
void prune_header(const httplib::Request &, httplib::Response &);
void publish_token(const httplib::Request &, httplib::Response &);
void archive_bundle(const httplib::Request &, httplib::Response &);
void render_index(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/create_session", create_session},
    {"/reconcile_index", reconcile_index},
    {"/load_summary", load_summary},
    {"/prune_header", prune_header},
    {"/publish_token", publish_token},
    {"/archive_bundle/(.+)", archive_bundle},
    {"/render_index", render_index},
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
