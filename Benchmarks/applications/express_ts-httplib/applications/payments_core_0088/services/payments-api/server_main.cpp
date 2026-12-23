#include <cstdlib>
#include "httplib.h"

void authorize_payment(const httplib::Request &, httplib::Response &);
void rotate_profile(const httplib::Request &, httplib::Response &);
void verify_summary(const httplib::Request &, httplib::Response &);
void render_mandate(const httplib::Request &, httplib::Response &);
void load_threshold(const httplib::Request &, httplib::Response &);
void rotate_policy(const httplib::Request &, httplib::Response &);
void annotate_checkpoint(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/authorize_payment", authorize_payment},
    {"/rotate_profile", rotate_profile},
    {"/verify_summary", verify_summary},
    {"/render_mandate", render_mandate},
    {"/load_threshold", load_threshold},
    {"/rotate_policy", rotate_policy},
    {"/annotate_checkpoint", annotate_checkpoint},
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
