#include <cstdlib>
#include "httplib.h"

void validate_address(const httplib::Request &, httplib::Response &);
void enrich_receipt(const httplib::Request &, httplib::Response &);
void merge_header(const httplib::Request &, httplib::Response &);
void render_policy(const httplib::Request &, httplib::Response &);
void publish_digest(const httplib::Request &, httplib::Response &);
void compact_waybill(const httplib::Request &, httplib::Response &);
void normalize_checkpoint(const httplib::Request &, httplib::Response &);
void summarize_receipt(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/validate_address", validate_address},
    {"/enrich_receipt", enrich_receipt},
    {"/merge_header", merge_header},
    {"/render_policy", render_policy},
    {"/publish_digest", publish_digest},
    {"/compact_waybill", compact_waybill},
    {"/normalize_checkpoint", normalize_checkpoint},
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
