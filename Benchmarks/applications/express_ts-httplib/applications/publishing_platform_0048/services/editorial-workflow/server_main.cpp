#include <cstdlib>
#include "httplib.h"

void review_editorial(const httplib::Request &, httplib::Response &);
void format_taxonomy(const httplib::Request &, httplib::Response &);
void summarize_article(const httplib::Request &, httplib::Response &);
void load_checkpoint(const httplib::Request &, httplib::Response &);
void resolve_report(const httplib::Request &, httplib::Response &);
void resolve_revision(const httplib::Request &, httplib::Response &);
void render_threshold(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/review_editorial", review_editorial},
    {"/format_taxonomy/(.+)", format_taxonomy},
    {"/summarize_article", summarize_article},
    {"/load_checkpoint", load_checkpoint},
    {"/resolve_report/(.+)", resolve_report},
    {"/resolve_revision", resolve_revision},
    {"/render_threshold", render_threshold},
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
