#include <cstdlib>
#include "httplib.h"

void credit_wallet(const httplib::Request &, httplib::Response &);
void validate_checkpoint(const httplib::Request &, httplib::Response &);
void normalize_profile(const httplib::Request &, httplib::Response &);
void audit_checkpoint(const httplib::Request &, httplib::Response &);
void reconcile_record(const httplib::Request &, httplib::Response &);
void rotate_roster(const httplib::Request &, httplib::Response &);
void compact_schedule(const httplib::Request &, httplib::Response &);
void prune_roster(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/credit_wallet", credit_wallet},
    {"/validate_checkpoint", validate_checkpoint},
    {"/normalize_profile", normalize_profile},
    {"/audit_checkpoint", audit_checkpoint},
    {"/reconcile_record", reconcile_record},
    {"/rotate_roster", rotate_roster},
    {"/compact_schedule", compact_schedule},
    {"/prune_roster", prune_roster},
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
