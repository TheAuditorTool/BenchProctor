#include <cstdlib>
#include "httplib.h"

void request_approval(const httplib::Request &, httplib::Response &);
void reconcile_roster(const httplib::Request &, httplib::Response &);
void summarize_checkpoint(const httplib::Request &, httplib::Response &);
void build_ledger(const httplib::Request &, httplib::Response &);
void collect_batch(const httplib::Request &, httplib::Response &);
void load_artifact(const httplib::Request &, httplib::Response &);
void prune_window(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/request_approval", request_approval},
    {"/reconcile_roster", reconcile_roster},
    {"/summarize_checkpoint", summarize_checkpoint},
    {"/build_ledger", build_ledger},
    {"/collect_batch", collect_batch},
    {"/load_artifact", load_artifact},
    {"/prune_window", prune_window},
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
