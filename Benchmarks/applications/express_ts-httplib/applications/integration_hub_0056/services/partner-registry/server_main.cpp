#include <cstdlib>
#include "httplib.h"

void register_partner(const httplib::Request &, httplib::Response &);
void merge_summary(const httplib::Request &, httplib::Response &);
void fetch_profile(const httplib::Request &, httplib::Response &);
void audit_header(const httplib::Request &, httplib::Response &);
void collect_digest(const httplib::Request &, httplib::Response &);
void audit_partner(const httplib::Request &, httplib::Response &);
void summarize_roster(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/register_partner", register_partner},
    {"/merge_summary/(.+)", merge_summary},
    {"/fetch_profile", fetch_profile},
    {"/audit_header", audit_header},
    {"/collect_digest", collect_digest},
    {"/audit_partner", audit_partner},
    {"/summarize_roster", summarize_roster},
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
