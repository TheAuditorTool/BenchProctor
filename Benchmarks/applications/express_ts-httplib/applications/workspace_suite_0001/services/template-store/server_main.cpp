#include <cstdlib>
#include "httplib.h"

void apply_template(const httplib::Request &, httplib::Response &);
void prune_receipt(const httplib::Request &, httplib::Response &);
void load_roster(const httplib::Request &, httplib::Response &);
void build_profile(const httplib::Request &, httplib::Response &);
void validate_policy(const httplib::Request &, httplib::Response &);
void rotate_config(const httplib::Request &, httplib::Response &);
void annotate_membership(const httplib::Request &, httplib::Response &);
void fetch_receipt(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/apply_template", apply_template},
    {"/prune_receipt", prune_receipt},
    {"/load_roster", load_roster},
    {"/build_profile", build_profile},
    {"/validate_policy", validate_policy},
    {"/rotate_config", rotate_config},
    {"/annotate_membership", annotate_membership},
    {"/fetch_receipt", fetch_receipt},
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
