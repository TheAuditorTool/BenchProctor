#include <cstdlib>
#include "httplib.h"

void apply_macro(const httplib::Request &, httplib::Response &);
void verify_survey(const httplib::Request &, httplib::Response &);
void publish_escalation(const httplib::Request &, httplib::Response &);
void validate_escalation(const httplib::Request &, httplib::Response &);
void reconcile_index(const httplib::Request &, httplib::Response &);
void archive_record(const httplib::Request &, httplib::Response &);
void build_window(const httplib::Request &, httplib::Response &);
void verify_checkpoint(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/apply_macro", apply_macro},
    {"/verify_survey", verify_survey},
    {"/publish_escalation", publish_escalation},
    {"/validate_escalation", validate_escalation},
    {"/reconcile_index", reconcile_index},
    {"/archive_record", archive_record},
    {"/build_window", build_window},
    {"/verify_checkpoint", verify_checkpoint},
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
