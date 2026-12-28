#include <cstdlib>
#include "httplib.h"

void build_statement(const httplib::Request &, httplib::Response &);
void format_profile(const httplib::Request &, httplib::Response &);
void collect_threshold(const httplib::Request &, httplib::Response &);
void collect_manifest(const httplib::Request &, httplib::Response &);
void normalize_roster(const httplib::Request &, httplib::Response &);
void rotate_index(const httplib::Request &, httplib::Response &);
void annotate_batch(const httplib::Request &, httplib::Response &);
void render_bundle(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/build_statement", build_statement},
    {"/format_profile", format_profile},
    {"/collect_threshold", collect_threshold},
    {"/collect_manifest", collect_manifest},
    {"/normalize_roster", normalize_roster},
    {"/rotate_index", rotate_index},
    {"/annotate_batch", annotate_batch},
    {"/render_bundle", render_bundle},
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
