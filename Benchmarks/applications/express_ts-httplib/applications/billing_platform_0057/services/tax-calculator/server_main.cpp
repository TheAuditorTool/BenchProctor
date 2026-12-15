#include <cstdlib>
#include "httplib.h"

void compute_tax(const httplib::Request &, httplib::Response &);
void archive_charge(const httplib::Request &, httplib::Response &);
void format_dunning(const httplib::Request &, httplib::Response &);
void merge_header(const httplib::Request &, httplib::Response &);
void fetch_checkpoint(const httplib::Request &, httplib::Response &);
void summarize_manifest(const httplib::Request &, httplib::Response &);
void rotate_profile(const httplib::Request &, httplib::Response &);
void build_bundle(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/compute_tax", compute_tax},
    {"/archive_charge", archive_charge},
    {"/format_dunning", format_dunning},
    {"/merge_header", merge_header},
    {"/fetch_checkpoint", fetch_checkpoint},
    {"/summarize_manifest", summarize_manifest},
    {"/rotate_profile", rotate_profile},
    {"/build_bundle", build_bundle},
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
