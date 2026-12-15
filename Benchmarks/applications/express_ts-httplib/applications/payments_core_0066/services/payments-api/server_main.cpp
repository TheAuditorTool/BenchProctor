#include <cstdlib>
#include "httplib.h"

void authorize_payment(const httplib::Request &, httplib::Response &);
void audit_mandate(const httplib::Request &, httplib::Response &);
void resolve_schedule(const httplib::Request &, httplib::Response &);
void fetch_bundle(const httplib::Request &, httplib::Response &);
void validate_batch(const httplib::Request &, httplib::Response &);
void normalize_index(const httplib::Request &, httplib::Response &);
void normalize_dispute(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/authorize_payment", authorize_payment},
    {"/audit_mandate", audit_mandate},
    {"/resolve_schedule", resolve_schedule},
    {"/fetch_bundle", fetch_bundle},
    {"/validate_batch", validate_batch},
    {"/normalize_index", normalize_index},
    {"/normalize_dispute", normalize_dispute},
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
