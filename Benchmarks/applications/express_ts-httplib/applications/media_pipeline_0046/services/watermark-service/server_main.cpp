#include <cstdlib>
#include "httplib.h"

void apply_watermark(const httplib::Request &, httplib::Response &);
void prune_record(const httplib::Request &, httplib::Response &);
void publish_report(const httplib::Request &, httplib::Response &);
void reconcile_record(const httplib::Request &, httplib::Response &);
void merge_report(const httplib::Request &, httplib::Response &);
void merge_summary(const httplib::Request &, httplib::Response &);
void normalize_snapshot(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/apply_watermark", apply_watermark},
    {"/prune_record", prune_record},
    {"/publish_report", publish_report},
    {"/reconcile_record", reconcile_record},
    {"/merge_report", merge_report},
    {"/merge_summary", merge_summary},
    {"/normalize_snapshot", normalize_snapshot},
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
