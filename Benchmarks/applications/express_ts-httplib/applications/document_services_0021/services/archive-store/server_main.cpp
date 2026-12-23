#include <cstdlib>
#include "httplib.h"

void store_archive(const httplib::Request &, httplib::Response &);
void prune_profile(const httplib::Request &, httplib::Response &);
void render_digest(const httplib::Request &, httplib::Response &);
void validate_profile(const httplib::Request &, httplib::Response &);
void enrich_config(const httplib::Request &, httplib::Response &);
void prune_report(const httplib::Request &, httplib::Response &);
void collect_receipt(const httplib::Request &, httplib::Response &);
void collect_conversion(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/store_archive", store_archive},
    {"/prune_profile", prune_profile},
    {"/render_digest", render_digest},
    {"/validate_profile", validate_profile},
    {"/enrich_config", enrich_config},
    {"/prune_report", prune_report},
    {"/collect_receipt", collect_receipt},
    {"/collect_conversion", collect_conversion},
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
