#include <cstdlib>
#include "httplib.h"

void record_consent(const httplib::Request &, httplib::Response &);
void export_session(const httplib::Request &, httplib::Response &);
void reconcile_digest(const httplib::Request &, httplib::Response &);
void prune_window(const httplib::Request &, httplib::Response &);
void merge_schedule(const httplib::Request &, httplib::Response &);
void fetch_manifest(const httplib::Request &, httplib::Response &);
void summarize_session(const httplib::Request &, httplib::Response &);
void annotate_session(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/record_consent", record_consent},
    {"/export_session/(.+)", export_session},
    {"/reconcile_digest", reconcile_digest},
    {"/prune_window", prune_window},
    {"/merge_schedule", merge_schedule},
    {"/fetch_manifest", fetch_manifest},
    {"/summarize_session", summarize_session},
    {"/annotate_session", annotate_session},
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
