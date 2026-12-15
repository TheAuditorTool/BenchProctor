#include <cstdlib>
#include "httplib.h"

void poll_tracking(const httplib::Request &, httplib::Response &);
void summarize_bundle(const httplib::Request &, httplib::Response &);
void validate_threshold(const httplib::Request &, httplib::Response &);
void enrich_header(const httplib::Request &, httplib::Response &);
void resolve_header(const httplib::Request &, httplib::Response &);
void enrich_record(const httplib::Request &, httplib::Response &);
void resolve_config(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/poll_tracking", [](const httplib::Request &req, httplib::Response &res) { poll_tracking(req, res); });
    server->Post("/summarize_bundle", [](const httplib::Request &req, httplib::Response &res) { summarize_bundle(req, res); });
    server->Post("/validate_threshold", [](const httplib::Request &req, httplib::Response &res) { validate_threshold(req, res); });
    server->Post("/enrich_header", [](const httplib::Request &req, httplib::Response &res) { enrich_header(req, res); });
    server->Post("/resolve_header", [](const httplib::Request &req, httplib::Response &res) { resolve_header(req, res); });
    server->Post("/enrich_record", [](const httplib::Request &req, httplib::Response &res) { enrich_record(req, res); });
    server->Post("/resolve_config", [](const httplib::Request &req, httplib::Response &res) { resolve_config(req, res); });
}

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    mount_forwarded(&svr);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
