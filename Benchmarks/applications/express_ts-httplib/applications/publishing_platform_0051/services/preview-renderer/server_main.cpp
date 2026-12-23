#include <cstdlib>
#include "httplib.h"

void render_preview(const httplib::Request &, httplib::Response &);
void archive_roster(const httplib::Request &, httplib::Response &);
void compact_threshold(const httplib::Request &, httplib::Response &);
void export_schedule(const httplib::Request &, httplib::Response &);
void annotate_batch(const httplib::Request &, httplib::Response &);
void summarize_batch(const httplib::Request &, httplib::Response &);
void merge_ledger(const httplib::Request &, httplib::Response &);
void normalize_checkpoint(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/render_preview", render_preview},
    {"/archive_roster", archive_roster},
    {"/compact_threshold", compact_threshold},
    {"/export_schedule", export_schedule},
    {"/annotate_batch", annotate_batch},
    {"/summarize_batch", summarize_batch},
    {"/merge_ledger", merge_ledger},
    {"/normalize_checkpoint", normalize_checkpoint},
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
