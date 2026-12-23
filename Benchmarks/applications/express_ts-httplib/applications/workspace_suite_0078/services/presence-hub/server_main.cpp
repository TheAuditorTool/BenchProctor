#include <cstdlib>
#include "httplib.h"

void track_presence(const httplib::Request &, httplib::Response &);
void build_header(const httplib::Request &, httplib::Response &);
void export_record(const httplib::Request &, httplib::Response &);
void rotate_manifest(const httplib::Request &, httplib::Response &);
void verify_policy(const httplib::Request &, httplib::Response &);
void publish_report(const httplib::Request &, httplib::Response &);
void summarize_ledger(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/track_presence", track_presence},
    {"/build_header", build_header},
    {"/export_record", export_record},
    {"/rotate_manifest", rotate_manifest},
    {"/verify_policy", verify_policy},
    {"/publish_report", publish_report},
    {"/summarize_ledger", summarize_ledger},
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
