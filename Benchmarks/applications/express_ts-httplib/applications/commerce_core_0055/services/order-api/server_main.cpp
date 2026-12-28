#include <cstdlib>
#include "httplib.h"

void place_order(const httplib::Request &, httplib::Response &);
void collect_promotion(const httplib::Request &, httplib::Response &);
void summarize_digest(const httplib::Request &, httplib::Response &);
void enrich_schedule(const httplib::Request &, httplib::Response &);
void verify_report(const httplib::Request &, httplib::Response &);
void load_config(const httplib::Request &, httplib::Response &);
void load_profile(const httplib::Request &, httplib::Response &);
void audit_header(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/place_order", place_order},
    {"/collect_promotion", collect_promotion},
    {"/summarize_digest", summarize_digest},
    {"/enrich_schedule", enrich_schedule},
    {"/verify_report/(.+)", verify_report},
    {"/load_config", load_config},
    {"/load_profile", load_profile},
    {"/audit_header", audit_header},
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
