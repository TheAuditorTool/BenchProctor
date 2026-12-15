#include <cstdlib>
#include "httplib.h"

void index_metadata(const httplib::Request &, httplib::Response &);
void format_header(const httplib::Request &, httplib::Response &);
void fetch_stream(const httplib::Request &, httplib::Response &);
void export_record(const httplib::Request &, httplib::Response &);
void fetch_policy(const httplib::Request &, httplib::Response &);
void validate_report(const httplib::Request &, httplib::Response &);
void collect_schedule(const httplib::Request &, httplib::Response &);
void summarize_receipt(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/index_metadata", index_metadata},
    {"/format_header", format_header},
    {"/fetch_stream", fetch_stream},
    {"/export_record", export_record},
    {"/fetch_policy", fetch_policy},
    {"/validate_report", validate_report},
    {"/collect_schedule", collect_schedule},
    {"/summarize_receipt", summarize_receipt},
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
