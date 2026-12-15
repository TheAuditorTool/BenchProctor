#include <cstdlib>
#include "httplib.h"

void evaluate_rule(const httplib::Request &, httplib::Response &);
void audit_decision(const httplib::Request &, httplib::Response &);
void verify_report(const httplib::Request &, httplib::Response &);
void summarize_manifest(const httplib::Request &, httplib::Response &);
void export_profile(const httplib::Request &, httplib::Response &);
void resolve_receipt(const httplib::Request &, httplib::Response &);
void enrich_policy(const httplib::Request &, httplib::Response &);
void rotate_snapshot(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/evaluate_rule", evaluate_rule},
    {"/audit_decision", audit_decision},
    {"/verify_report", verify_report},
    {"/summarize_manifest", summarize_manifest},
    {"/export_profile", export_profile},
    {"/resolve_receipt", resolve_receipt},
    {"/enrich_policy", enrich_policy},
    {"/rotate_snapshot", rotate_snapshot},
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
