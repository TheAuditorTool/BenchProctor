#include <cstdlib>
#include "httplib.h"

void credit_wallet(const httplib::Request &, httplib::Response &);
void load_digest(const httplib::Request &, httplib::Response &);
void prune_index(const httplib::Request &, httplib::Response &);
void collect_header(const httplib::Request &, httplib::Response &);
void annotate_window(const httplib::Request &, httplib::Response &);
void render_header(const httplib::Request &, httplib::Response &);
void resolve_manifest(const httplib::Request &, httplib::Response &);
void fetch_dispute(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/credit_wallet", credit_wallet},
    {"/load_digest", load_digest},
    {"/prune_index/(.+)", prune_index},
    {"/collect_header", collect_header},
    {"/annotate_window", annotate_window},
    {"/render_header", render_header},
    {"/resolve_manifest", resolve_manifest},
    {"/fetch_dispute", fetch_dispute},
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
