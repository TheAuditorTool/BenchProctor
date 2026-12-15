#include <cstdlib>
#include "httplib.h"

void declare_customs(const httplib::Request &, httplib::Response &);
void rotate_config(const httplib::Request &, httplib::Response &);
void build_index(const httplib::Request &, httplib::Response &);
void load_checkpoint(const httplib::Request &, httplib::Response &);
void collect_roster(const httplib::Request &, httplib::Response &);
void validate_ledger(const httplib::Request &, httplib::Response &);
void enrich_header(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/declare_customs", declare_customs},
    {"/rotate_config", rotate_config},
    {"/build_index", build_index},
    {"/load_checkpoint", load_checkpoint},
    {"/collect_roster", collect_roster},
    {"/validate_ledger", validate_ledger},
    {"/enrich_header", enrich_header},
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
