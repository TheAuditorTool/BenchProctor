#include <cstdlib>
#include "httplib.h"

void register_environment(const httplib::Request &, httplib::Response &);
void archive_bundle(const httplib::Request &, httplib::Response &);
void validate_threshold(const httplib::Request &, httplib::Response &);
void export_release(const httplib::Request &, httplib::Response &);
void normalize_summary(const httplib::Request &, httplib::Response &);
void normalize_profile(const httplib::Request &, httplib::Response &);
void load_snapshot(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/register_environment", &register_environment);
    svr.Post("/archive_bundle", &archive_bundle);
    svr.Post("/validate_threshold", &validate_threshold);
    svr.Post("/export_release", &export_release);
    svr.Post("/normalize_summary", &normalize_summary);
    svr.Post("/normalize_profile", &normalize_profile);
    svr.Post("/load_snapshot", &load_snapshot);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
