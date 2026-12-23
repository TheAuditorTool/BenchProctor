#include <cstdlib>
#include "httplib.h"

void track_presence(const httplib::Request &, httplib::Response &);
void fetch_workspace(const httplib::Request &, httplib::Response &);
void render_comment(const httplib::Request &, httplib::Response &);
void merge_record(const httplib::Request &, httplib::Response &);
void resolve_workspace(const httplib::Request &, httplib::Response &);
void export_header(const httplib::Request &, httplib::Response &);
void load_report(const httplib::Request &, httplib::Response &);
void summarize_digest(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/track_presence", track_presence},
    {"/fetch_workspace", fetch_workspace},
    {"/render_comment", render_comment},
    {"/merge_record", merge_record},
    {"/resolve_workspace", resolve_workspace},
    {"/export_header", export_header},
    {"/load_report", load_report},
    {"/summarize_digest", summarize_digest},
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
