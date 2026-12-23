#include <cstdlib>
#include "httplib.h"

void rollout_config(const httplib::Request &, httplib::Response &);
void merge_window(const httplib::Request &, httplib::Response &);
void audit_digest(const httplib::Request &, httplib::Response &);
void validate_snapshot(const httplib::Request &, httplib::Response &);
void collect_batch(const httplib::Request &, httplib::Response &);
void rotate_batch(const httplib::Request &, httplib::Response &);
void fetch_quota(const httplib::Request &, httplib::Response &);
void audit_quota(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/rollout_config", rollout_config},
    {"/merge_window", merge_window},
    {"/audit_digest", audit_digest},
    {"/validate_snapshot", validate_snapshot},
    {"/collect_batch", collect_batch},
    {"/rotate_batch", rotate_batch},
    {"/fetch_quota", fetch_quota},
    {"/audit_quota", audit_quota},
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
