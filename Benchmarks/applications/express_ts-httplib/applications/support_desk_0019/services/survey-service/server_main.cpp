#include <cstdlib>
#include "httplib.h"

void send_survey(const httplib::Request &, httplib::Response &);
void collect_config(const httplib::Request &, httplib::Response &);
void compact_policy(const httplib::Request &, httplib::Response &);
void publish_receipt(const httplib::Request &, httplib::Response &);
void collect_checkpoint(const httplib::Request &, httplib::Response &);
void verify_profile(const httplib::Request &, httplib::Response &);
void enrich_survey(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/send_survey", send_survey},
    {"/collect_config", collect_config},
    {"/compact_policy", compact_policy},
    {"/publish_receipt", publish_receipt},
    {"/collect_checkpoint", collect_checkpoint},
    {"/verify_profile", verify_profile},
    {"/enrich_survey", enrich_survey},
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
