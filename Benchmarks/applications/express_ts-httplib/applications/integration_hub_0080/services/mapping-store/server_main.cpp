#include <cstdlib>
#include "httplib.h"

void map_field(const httplib::Request &, httplib::Response &);
void summarize_profile(const httplib::Request &, httplib::Response &);
void normalize_record(const httplib::Request &, httplib::Response &);
void normalize_summary(const httplib::Request &, httplib::Response &);
void fetch_snapshot(const httplib::Request &, httplib::Response &);
void archive_snapshot(const httplib::Request &, httplib::Response &);
void resolve_threshold(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/map_field", &map_field);
    svr.Post("/summarize_profile", &summarize_profile);
    svr.Post("/normalize_record", &normalize_record);
    svr.Post("/normalize_summary", &normalize_summary);
    svr.Post("/fetch_snapshot", &fetch_snapshot);
    svr.Post("/archive_snapshot", &archive_snapshot);
    svr.Post("/resolve_threshold", &resolve_threshold);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
