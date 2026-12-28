#include <cstdlib>
#include "httplib.h"

void enroll_device(const httplib::Request &, httplib::Response &);
void compact_manifest(const httplib::Request &, httplib::Response &);
void validate_summary(const httplib::Request &, httplib::Response &);
void prune_policy(const httplib::Request &, httplib::Response &);
void resolve_config(const httplib::Request &, httplib::Response &);
void resolve_token(const httplib::Request &, httplib::Response &);
void archive_schedule(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/enroll_device", &enroll_device);
    svr.Post("/compact_manifest", &compact_manifest);
    svr.Post("/validate_summary", &validate_summary);
    svr.Post("/prune_policy", &prune_policy);
    svr.Post("/resolve_config", &resolve_config);
    svr.Post("/resolve_token", &resolve_token);
    svr.Post("/archive_schedule", &archive_schedule);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
