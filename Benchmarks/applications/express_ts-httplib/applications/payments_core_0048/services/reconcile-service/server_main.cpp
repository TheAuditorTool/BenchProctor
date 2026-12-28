#include <cstdlib>
#include "httplib.h"

void run_reconciliation(const httplib::Request &, httplib::Response &);
void audit_dispute(const httplib::Request &, httplib::Response &);
void enrich_receipt(const httplib::Request &, httplib::Response &);
void normalize_policy(const httplib::Request &, httplib::Response &);
void validate_receipt(const httplib::Request &, httplib::Response &);
void fetch_roster(const httplib::Request &, httplib::Response &);
void prune_schedule(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/run_reconciliation", run_reconciliation},
    {"/audit_dispute", audit_dispute},
    {"/enrich_receipt", enrich_receipt},
    {"/normalize_policy", normalize_policy},
    {"/validate_receipt", validate_receipt},
    {"/fetch_roster", fetch_roster},
    {"/prune_schedule", prune_schedule},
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
