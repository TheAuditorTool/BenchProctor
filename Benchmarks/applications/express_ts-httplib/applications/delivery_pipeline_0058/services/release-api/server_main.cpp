#include <cstdlib>
#include "httplib.h"

void cut_release(const httplib::Request &, httplib::Response &);
void fetch_batch(const httplib::Request &, httplib::Response &);
void collect_batch(const httplib::Request &, httplib::Response &);
void resolve_summary(const httplib::Request &, httplib::Response &);
void archive_digest(const httplib::Request &, httplib::Response &);
void resolve_batch(const httplib::Request &, httplib::Response &);
void verify_report(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/cut_release", cut_release},
    {"/fetch_batch", fetch_batch},
    {"/collect_batch", collect_batch},
    {"/resolve_summary", resolve_summary},
    {"/archive_digest", archive_digest},
    {"/resolve_batch", resolve_batch},
    {"/verify_report", verify_report},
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
