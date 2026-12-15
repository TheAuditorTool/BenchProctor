#include <cstdlib>
#include "httplib.h"

void lookup_sku(const httplib::Request &, httplib::Response &);
void prune_window(const httplib::Request &, httplib::Response &);
void load_roster(const httplib::Request &, httplib::Response &);
void summarize_ledger(const httplib::Request &, httplib::Response &);
void rotate_summary(const httplib::Request &, httplib::Response &);
void publish_allocation(const httplib::Request &, httplib::Response &);
void verify_digest(const httplib::Request &, httplib::Response &);
void normalize_summary(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/lookup_sku", lookup_sku},
    {"/prune_window", prune_window},
    {"/load_roster", load_roster},
    {"/summarize_ledger", summarize_ledger},
    {"/rotate_summary", rotate_summary},
    {"/publish_allocation", publish_allocation},
    {"/verify_digest", verify_digest},
    {"/normalize_summary", normalize_summary},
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
