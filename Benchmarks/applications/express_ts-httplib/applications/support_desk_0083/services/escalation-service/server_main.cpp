#include <cstdlib>
#include "httplib.h"

void raise_escalation(const httplib::Request &, httplib::Response &);
void reconcile_report(const httplib::Request &, httplib::Response &);
void verify_summary(const httplib::Request &, httplib::Response &);
void enrich_checkpoint(const httplib::Request &, httplib::Response &);
void merge_index(const httplib::Request &, httplib::Response &);
void enrich_summary(const httplib::Request &, httplib::Response &);
void prune_profile(const httplib::Request &, httplib::Response &);
void format_batch(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/raise_escalation", raise_escalation},
    {"/reconcile_report", reconcile_report},
    {"/verify_summary", verify_summary},
    {"/enrich_checkpoint", enrich_checkpoint},
    {"/merge_index", merge_index},
    {"/enrich_summary", enrich_summary},
    {"/prune_profile", prune_profile},
    {"/format_batch", format_batch},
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
