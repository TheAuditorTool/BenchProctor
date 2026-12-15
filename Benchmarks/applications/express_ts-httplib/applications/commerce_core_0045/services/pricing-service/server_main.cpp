#include <cstdlib>
#include "httplib.h"

void quote_price(const httplib::Request &, httplib::Response &);
void build_promotion(const httplib::Request &, httplib::Response &);
void audit_index(const httplib::Request &, httplib::Response &);
void summarize_threshold(const httplib::Request &, httplib::Response &);
void prune_window(const httplib::Request &, httplib::Response &);
void format_schedule(const httplib::Request &, httplib::Response &);
void annotate_ledger(const httplib::Request &, httplib::Response &);
void annotate_config(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/quote_price", quote_price},
    {"/build_promotion", build_promotion},
    {"/audit_index", audit_index},
    {"/summarize_threshold", summarize_threshold},
    {"/prune_window", prune_window},
    {"/format_schedule", format_schedule},
    {"/annotate_ledger", annotate_ledger},
    {"/annotate_config", annotate_config},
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
