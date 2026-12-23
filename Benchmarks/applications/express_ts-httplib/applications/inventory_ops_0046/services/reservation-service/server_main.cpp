#include <cstdlib>
#include "httplib.h"

void hold_reservation(const httplib::Request &, httplib::Response &);
void fetch_allocation(const httplib::Request &, httplib::Response &);
void load_roster(const httplib::Request &, httplib::Response &);
void archive_bundle(const httplib::Request &, httplib::Response &);
void load_report(const httplib::Request &, httplib::Response &);
void validate_checkpoint(const httplib::Request &, httplib::Response &);
void rotate_profile(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/hold_reservation", hold_reservation},
    {"/fetch_allocation", fetch_allocation},
    {"/load_roster", load_roster},
    {"/archive_bundle", archive_bundle},
    {"/load_report", load_report},
    {"/validate_checkpoint", validate_checkpoint},
    {"/rotate_profile", rotate_profile},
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
