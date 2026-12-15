#include <cstdlib>
#include "httplib.h"

void record_consent(const httplib::Request &, httplib::Response &);
void enrich_digest(const httplib::Request &, httplib::Response &);
void validate_checkpoint(const httplib::Request &, httplib::Response &);
void verify_session(const httplib::Request &, httplib::Response &);
void publish_consent(const httplib::Request &, httplib::Response &);
void collect_report(const httplib::Request &, httplib::Response &);
void resolve_index(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/record_consent", [](const httplib::Request &req, httplib::Response &res) { record_consent(req, res); });
    server->Post("/enrich_digest", [](const httplib::Request &req, httplib::Response &res) { enrich_digest(req, res); });
    server->Post("/validate_checkpoint", [](const httplib::Request &req, httplib::Response &res) { validate_checkpoint(req, res); });
    server->Post("/verify_session", [](const httplib::Request &req, httplib::Response &res) { verify_session(req, res); });
    server->Post("/publish_consent", [](const httplib::Request &req, httplib::Response &res) { publish_consent(req, res); });
    server->Post("/collect_report", [](const httplib::Request &req, httplib::Response &res) { collect_report(req, res); });
    server->Post("/resolve_index", [](const httplib::Request &req, httplib::Response &res) { resolve_index(req, res); });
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
