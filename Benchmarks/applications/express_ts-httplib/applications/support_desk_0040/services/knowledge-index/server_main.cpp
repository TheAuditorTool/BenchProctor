#include <cstdlib>
#include "httplib.h"

void search_knowledge(const httplib::Request &, httplib::Response &);
void compact_survey(const httplib::Request &, httplib::Response &);
void merge_summary(const httplib::Request &, httplib::Response &);
void load_window(const httplib::Request &, httplib::Response &);
void load_report(const httplib::Request &, httplib::Response &);
void export_report(const httplib::Request &, httplib::Response &);
void publish_config(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/search_knowledge", search_knowledge},
    {"/compact_survey", compact_survey},
    {"/merge_summary", merge_summary},
    {"/load_window", load_window},
    {"/load_report", load_report},
    {"/export_report", export_report},
    {"/publish_config", publish_config},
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
