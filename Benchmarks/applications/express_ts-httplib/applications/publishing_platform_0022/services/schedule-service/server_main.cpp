#include <cstdlib>
#include "httplib.h"

void schedule_publication(const httplib::Request &, httplib::Response &);
void merge_roster(const httplib::Request &, httplib::Response &);
void render_receipt(const httplib::Request &, httplib::Response &);
void enrich_threshold(const httplib::Request &, httplib::Response &);
void collect_policy(const httplib::Request &, httplib::Response &);
void format_batch(const httplib::Request &, httplib::Response &);
void render_checkpoint(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/schedule_publication", schedule_publication},
    {"/merge_roster", merge_roster},
    {"/render_receipt", render_receipt},
    {"/enrich_threshold", enrich_threshold},
    {"/collect_policy", collect_policy},
    {"/format_batch", format_batch},
    {"/render_checkpoint", render_checkpoint},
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
