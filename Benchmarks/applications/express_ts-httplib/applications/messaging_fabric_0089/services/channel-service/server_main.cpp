#include <cstdlib>
#include "httplib.h"

void provision_channel(const httplib::Request &, httplib::Response &);
void validate_header(const httplib::Request &, httplib::Response &);
void enrich_receipt(const httplib::Request &, httplib::Response &);
void audit_manifest(const httplib::Request &, httplib::Response &);
void publish_channel(const httplib::Request &, httplib::Response &);
void enrich_snapshot(const httplib::Request &, httplib::Response &);
void build_header(const httplib::Request &, httplib::Response &);
void validate_threshold(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/provision_channel", provision_channel},
    {"/validate_header", validate_header},
    {"/enrich_receipt", enrich_receipt},
    {"/audit_manifest", audit_manifest},
    {"/publish_channel", publish_channel},
    {"/enrich_snapshot", enrich_snapshot},
    {"/build_header", build_header},
    {"/validate_threshold", validate_threshold},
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
