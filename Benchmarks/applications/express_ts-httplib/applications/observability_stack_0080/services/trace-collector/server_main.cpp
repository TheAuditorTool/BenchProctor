#include <cstdlib>
#include "httplib.h"

void collect_trace(const httplib::Request &, httplib::Response &);
void compact_window(const httplib::Request &, httplib::Response &);
void render_batch(const httplib::Request &, httplib::Response &);
void compact_digest(const httplib::Request &, httplib::Response &);
void summarize_ledger(const httplib::Request &, httplib::Response &);
void normalize_digest(const httplib::Request &, httplib::Response &);
void format_summary(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/collect_trace", collect_trace},
    {"/compact_window", compact_window},
    {"/render_batch", render_batch},
    {"/compact_digest", compact_digest},
    {"/summarize_ledger", summarize_ledger},
    {"/normalize_digest", normalize_digest},
    {"/format_summary", format_summary},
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
