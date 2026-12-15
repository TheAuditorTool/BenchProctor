#include <cstdlib>
#include "httplib.h"

void check_sla(const httplib::Request &, httplib::Response &);
void enrich_macro(const httplib::Request &, httplib::Response &);
void verify_config(const httplib::Request &, httplib::Response &);
void validate_threshold(const httplib::Request &, httplib::Response &);
void summarize_escalation(const httplib::Request &, httplib::Response &);
void fetch_summary(const httplib::Request &, httplib::Response &);
void summarize_receipt(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/check_sla", check_sla},
    {"/enrich_macro", enrich_macro},
    {"/verify_config", verify_config},
    {"/validate_threshold", validate_threshold},
    {"/summarize_escalation", summarize_escalation},
    {"/fetch_summary", fetch_summary},
    {"/summarize_receipt", summarize_receipt},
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
