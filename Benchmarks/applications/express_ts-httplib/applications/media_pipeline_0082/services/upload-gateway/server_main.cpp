#include <cstdlib>
#include "httplib.h"

void upload_asset(const httplib::Request &, httplib::Response &);
void archive_ledger(const httplib::Request &, httplib::Response &);
void resolve_checkpoint(const httplib::Request &, httplib::Response &);
void collect_policy(const httplib::Request &, httplib::Response &);
void render_record(const httplib::Request &, httplib::Response &);
void resolve_bundle(const httplib::Request &, httplib::Response &);
void format_index(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/upload_asset", upload_asset},
    {"/archive_ledger", archive_ledger},
    {"/resolve_checkpoint", resolve_checkpoint},
    {"/collect_policy", collect_policy},
    {"/render_record", render_record},
    {"/resolve_bundle", resolve_bundle},
    {"/format_index", format_index},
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
