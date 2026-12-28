#include <cstdlib>
#include "httplib.h"

void sync_directory(const httplib::Request &, httplib::Response &);
void fetch_summary(const httplib::Request &, httplib::Response &);
void build_checkpoint(const httplib::Request &, httplib::Response &);
void resolve_threshold(const httplib::Request &, httplib::Response &);
void verify_device(const httplib::Request &, httplib::Response &);
void collect_ledger(const httplib::Request &, httplib::Response &);
void build_report(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/sync_directory", sync_directory},
    {"/fetch_summary", fetch_summary},
    {"/build_checkpoint", build_checkpoint},
    {"/resolve_threshold", resolve_threshold},
    {"/verify_device", verify_device},
    {"/collect_ledger", collect_ledger},
    {"/build_report", build_report},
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
