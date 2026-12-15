#include <cstdlib>
#include "httplib.h"

void grant_share(const httplib::Request &, httplib::Response &);
void load_comment(const httplib::Request &, httplib::Response &);
void fetch_header(const httplib::Request &, httplib::Response &);
void publish_membership(const httplib::Request &, httplib::Response &);
void format_profile(const httplib::Request &, httplib::Response &);
void summarize_index(const httplib::Request &, httplib::Response &);
void compact_checkpoint(const httplib::Request &, httplib::Response &);
void rotate_report(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/grant_share", grant_share},
    {"/load_comment", load_comment},
    {"/fetch_header", fetch_header},
    {"/publish_membership", publish_membership},
    {"/format_profile", format_profile},
    {"/summarize_index", summarize_index},
    {"/compact_checkpoint", compact_checkpoint},
    {"/rotate_report", rotate_report},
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
