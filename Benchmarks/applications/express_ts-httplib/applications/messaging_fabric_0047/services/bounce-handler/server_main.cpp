#include <cstdlib>
#include "httplib.h"

void record_bounce(const httplib::Request &, httplib::Response &);
void load_receipt(const httplib::Request &, httplib::Response &);
void fetch_subscription(const httplib::Request &, httplib::Response &);
void summarize_snapshot(const httplib::Request &, httplib::Response &);
void enrich_header(const httplib::Request &, httplib::Response &);
void merge_bundle(const httplib::Request &, httplib::Response &);
void merge_message(const httplib::Request &, httplib::Response &);
void enrich_subscription(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/record_bounce", record_bounce},
    {"/load_receipt", load_receipt},
    {"/fetch_subscription", fetch_subscription},
    {"/summarize_snapshot/(.+)", summarize_snapshot},
    {"/enrich_header", enrich_header},
    {"/merge_bundle", merge_bundle},
    {"/merge_message", merge_message},
    {"/enrich_subscription", enrich_subscription},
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
