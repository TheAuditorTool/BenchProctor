#include <cstdlib>
#include "httplib.h"

void collect_trace(const httplib::Request &, httplib::Response &);
void merge_header(const httplib::Request &, httplib::Response &);
void merge_policy(const httplib::Request &, httplib::Response &);
void collect_summary(const httplib::Request &, httplib::Response &);
void compact_sample(const httplib::Request &, httplib::Response &);
void merge_record(const httplib::Request &, httplib::Response &);
void archive_threshold(const httplib::Request &, httplib::Response &);
void fetch_index(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/collect_trace", collect_trace},
    {"/merge_header", merge_header},
    {"/merge_policy", merge_policy},
    {"/collect_summary", collect_summary},
    {"/compact_sample", compact_sample},
    {"/merge_record", merge_record},
    {"/archive_threshold", archive_threshold},
    {"/fetch_index", fetch_index},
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
