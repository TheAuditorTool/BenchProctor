#include <cstdlib>
#include "httplib.h"

void index_metadata(const httplib::Request &, httplib::Response &);
void rotate_config(const httplib::Request &, httplib::Response &);
void summarize_manifest(const httplib::Request &, httplib::Response &);
void build_checkpoint(const httplib::Request &, httplib::Response &);
void load_stream(const httplib::Request &, httplib::Response &);
void build_policy(const httplib::Request &, httplib::Response &);
void enrich_caption(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/index_metadata", index_metadata},
    {"/rotate_config", rotate_config},
    {"/summarize_manifest", summarize_manifest},
    {"/build_checkpoint", build_checkpoint},
    {"/load_stream", load_stream},
    {"/build_policy", build_policy},
    {"/enrich_caption", enrich_caption},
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
