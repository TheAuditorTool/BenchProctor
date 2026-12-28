#include <cstdlib>
#include "httplib.h"

void review_editorial(const httplib::Request &, httplib::Response &);
void render_taxonomy(const httplib::Request &, httplib::Response &);
void rotate_threshold(const httplib::Request &, httplib::Response &);
void resolve_article(const httplib::Request &, httplib::Response &);
void annotate_summary(const httplib::Request &, httplib::Response &);
void export_summary(const httplib::Request &, httplib::Response &);
void build_window(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/review_editorial", review_editorial},
    {"/render_taxonomy", render_taxonomy},
    {"/rotate_threshold", rotate_threshold},
    {"/resolve_article", resolve_article},
    {"/annotate_summary", annotate_summary},
    {"/export_summary", export_summary},
    {"/build_window", build_window},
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
