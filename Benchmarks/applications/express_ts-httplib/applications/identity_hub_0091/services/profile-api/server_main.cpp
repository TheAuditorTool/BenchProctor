#include <cstdlib>
#include "httplib.h"

void update_profile(const httplib::Request &, httplib::Response &);
void archive_threshold(const httplib::Request &, httplib::Response &);
void summarize_snapshot(const httplib::Request &, httplib::Response &);
void load_threshold(const httplib::Request &, httplib::Response &);
void render_checkpoint(const httplib::Request &, httplib::Response &);
void reconcile_roster(const httplib::Request &, httplib::Response &);
void export_token(const httplib::Request &, httplib::Response &);
void export_digest(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/update_profile", update_profile},
    {"/archive_threshold", archive_threshold},
    {"/summarize_snapshot", summarize_snapshot},
    {"/load_threshold", load_threshold},
    {"/render_checkpoint", render_checkpoint},
    {"/reconcile_roster", reconcile_roster},
    {"/export_token", export_token},
    {"/export_digest", export_digest},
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
