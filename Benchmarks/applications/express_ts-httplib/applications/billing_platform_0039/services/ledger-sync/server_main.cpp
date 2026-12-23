#include <cstdlib>
#include "httplib.h"

void post_ledger_entry(const httplib::Request &, httplib::Response &);
void fetch_profile(const httplib::Request &, httplib::Response &);
void validate_schedule(const httplib::Request &, httplib::Response &);
void annotate_statement(const httplib::Request &, httplib::Response &);
void archive_index(const httplib::Request &, httplib::Response &);
void verify_index(const httplib::Request &, httplib::Response &);
void verify_threshold(const httplib::Request &, httplib::Response &);
void compact_roster(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/post_ledger_entry", post_ledger_entry},
    {"/fetch_profile", fetch_profile},
    {"/validate_schedule", validate_schedule},
    {"/annotate_statement", annotate_statement},
    {"/archive_index", archive_index},
    {"/verify_index", verify_index},
    {"/verify_threshold", verify_threshold},
    {"/compact_roster", compact_roster},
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
