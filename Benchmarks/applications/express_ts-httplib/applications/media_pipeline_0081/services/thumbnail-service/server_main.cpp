#include <cstdlib>
#include "httplib.h"

void render_thumbnail(const httplib::Request &, httplib::Response &);
void normalize_window(const httplib::Request &, httplib::Response &);
void merge_checkpoint(const httplib::Request &, httplib::Response &);
void normalize_record(const httplib::Request &, httplib::Response &);
void fetch_digest(const httplib::Request &, httplib::Response &);
void validate_record(const httplib::Request &, httplib::Response &);
void validate_index(const httplib::Request &, httplib::Response &);
void export_config(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/render_thumbnail", render_thumbnail},
    {"/normalize_window", normalize_window},
    {"/merge_checkpoint", merge_checkpoint},
    {"/normalize_record/(.+)", normalize_record},
    {"/fetch_digest", fetch_digest},
    {"/validate_record", validate_record},
    {"/validate_index", validate_index},
    {"/export_config", export_config},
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
