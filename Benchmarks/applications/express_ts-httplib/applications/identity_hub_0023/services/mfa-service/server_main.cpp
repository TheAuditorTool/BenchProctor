#include <cstdlib>
#include "httplib.h"

void verify_mfa(const httplib::Request &, httplib::Response &);
void validate_config(const httplib::Request &, httplib::Response &);
void merge_session(const httplib::Request &, httplib::Response &);
void normalize_device(const httplib::Request &, httplib::Response &);
void resolve_device(const httplib::Request &, httplib::Response &);
void verify_summary(const httplib::Request &, httplib::Response &);
void annotate_snapshot(const httplib::Request &, httplib::Response &);
void verify_token(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/verify_mfa", verify_mfa},
    {"/validate_config", validate_config},
    {"/merge_session", merge_session},
    {"/normalize_device", normalize_device},
    {"/resolve_device", resolve_device},
    {"/verify_summary", verify_summary},
    {"/annotate_snapshot", annotate_snapshot},
    {"/verify_token", verify_token},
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
