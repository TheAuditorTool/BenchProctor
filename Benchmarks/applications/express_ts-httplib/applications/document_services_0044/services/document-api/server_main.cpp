#include <cstdlib>
#include "httplib.h"

void upload_document(const httplib::Request &, httplib::Response &);
void annotate_record(const httplib::Request &, httplib::Response &);
void collect_receipt(const httplib::Request &, httplib::Response &);
void export_manifest(const httplib::Request &, httplib::Response &);
void format_summary(const httplib::Request &, httplib::Response &);
void collect_threshold(const httplib::Request &, httplib::Response &);
void rotate_record(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/upload_document", upload_document},
    {"/annotate_record", annotate_record},
    {"/collect_receipt", collect_receipt},
    {"/export_manifest", export_manifest},
    {"/format_summary", format_summary},
    {"/collect_threshold", collect_threshold},
    {"/rotate_record", rotate_record},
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
