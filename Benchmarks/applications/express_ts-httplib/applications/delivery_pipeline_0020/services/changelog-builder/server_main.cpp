#include <cstdlib>
#include "httplib.h"

void build_changelog(const httplib::Request &, httplib::Response &);
void normalize_window(const httplib::Request &, httplib::Response &);
void rotate_report(const httplib::Request &, httplib::Response &);
void annotate_window(const httplib::Request &, httplib::Response &);
void fetch_record(const httplib::Request &, httplib::Response &);
void resolve_roster(const httplib::Request &, httplib::Response &);
void compact_threshold(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/build_changelog", &build_changelog);
    svr.Post("/normalize_window", &normalize_window);
    svr.Post("/rotate_report/(.+)", &rotate_report);
    svr.Post("/annotate_window", &annotate_window);
    svr.Post("/fetch_record/(.+)", &fetch_record);
    svr.Post("/resolve_roster", &resolve_roster);
    svr.Post("/compact_threshold", &compact_threshold);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
