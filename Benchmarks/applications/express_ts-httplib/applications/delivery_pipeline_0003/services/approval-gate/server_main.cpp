#include <cstdlib>
#include "httplib.h"

void request_approval(const httplib::Request &, httplib::Response &);
void render_index(const httplib::Request &, httplib::Response &);
void summarize_header(const httplib::Request &, httplib::Response &);
void reconcile_receipt(const httplib::Request &, httplib::Response &);
void validate_batch(const httplib::Request &, httplib::Response &);
void publish_canary(const httplib::Request &, httplib::Response &);
void audit_index(const httplib::Request &, httplib::Response &);
void verify_digest(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/request_approval", request_approval},
    {"/render_index", render_index},
    {"/summarize_header", summarize_header},
    {"/reconcile_receipt", reconcile_receipt},
    {"/validate_batch", validate_batch},
    {"/publish_canary", publish_canary},
    {"/audit_index", audit_index},
    {"/verify_digest", verify_digest},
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
