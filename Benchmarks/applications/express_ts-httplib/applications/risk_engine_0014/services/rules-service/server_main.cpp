#include <cstdlib>
#include "httplib.h"

void evaluate_rule(const httplib::Request &, httplib::Response &);
void validate_record(const httplib::Request &, httplib::Response &);
void validate_window(const httplib::Request &, httplib::Response &);
void fetch_decision(const httplib::Request &, httplib::Response &);
void resolve_threshold(const httplib::Request &, httplib::Response &);
void publish_decision(const httplib::Request &, httplib::Response &);
void reconcile_batch(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/evaluate_rule", [](const httplib::Request &req, httplib::Response &res) { evaluate_rule(req, res); });
    server->Post("/validate_record", [](const httplib::Request &req, httplib::Response &res) { validate_record(req, res); });
    server->Post("/validate_window", [](const httplib::Request &req, httplib::Response &res) { validate_window(req, res); });
    server->Post("/fetch_decision", [](const httplib::Request &req, httplib::Response &res) { fetch_decision(req, res); });
    server->Post("/resolve_threshold", [](const httplib::Request &req, httplib::Response &res) { resolve_threshold(req, res); });
    server->Post("/publish_decision", [](const httplib::Request &req, httplib::Response &res) { publish_decision(req, res); });
    server->Post("/reconcile_batch", [](const httplib::Request &req, httplib::Response &res) { reconcile_batch(req, res); });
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
