#include <cstdlib>
#include "httplib.h"

void convert_fx(const httplib::Request &, httplib::Response &);
void format_digest(const httplib::Request &, httplib::Response &);
void load_digest(const httplib::Request &, httplib::Response &);
void archive_header(const httplib::Request &, httplib::Response &);
void fetch_bundle(const httplib::Request &, httplib::Response &);
void publish_roster(const httplib::Request &, httplib::Response &);
void reconcile_summary(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/convert_fx", convert_fx},
    {"/format_digest", format_digest},
    {"/load_digest", load_digest},
    {"/archive_header", archive_header},
    {"/fetch_bundle", fetch_bundle},
    {"/publish_roster", publish_roster},
    {"/reconcile_summary", reconcile_summary},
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
