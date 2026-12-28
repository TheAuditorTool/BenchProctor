#include <cstdlib>
#include "httplib.h"

void capture_payment(const httplib::Request &, httplib::Response &);
void validate_roster(const httplib::Request &, httplib::Response &);
void resolve_receipt(const httplib::Request &, httplib::Response &);
void archive_digest(const httplib::Request &, httplib::Response &);
void render_policy(const httplib::Request &, httplib::Response &);
void annotate_batch(const httplib::Request &, httplib::Response &);
void render_bundle(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/capture_payment", capture_payment},
    {"/validate_roster", validate_roster},
    {"/resolve_receipt", resolve_receipt},
    {"/archive_digest", archive_digest},
    {"/render_policy", render_policy},
    {"/annotate_batch", annotate_batch},
    {"/render_bundle", render_bundle},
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
