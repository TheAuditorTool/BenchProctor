#include <cstdlib>
#include "httplib.h"

void request_return(const httplib::Request &, httplib::Response &);
void normalize_schedule(const httplib::Request &, httplib::Response &);
void validate_ledger(const httplib::Request &, httplib::Response &);
void normalize_snapshot(const httplib::Request &, httplib::Response &);
void normalize_fulfillment(const httplib::Request &, httplib::Response &);
void verify_config(const httplib::Request &, httplib::Response &);
void compact_policy(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/request_return", [](const httplib::Request &req, httplib::Response &res) { request_return(req, res); });
    server->Post("/normalize_schedule", [](const httplib::Request &req, httplib::Response &res) { normalize_schedule(req, res); });
    server->Post("/validate_ledger", [](const httplib::Request &req, httplib::Response &res) { validate_ledger(req, res); });
    server->Post("/normalize_snapshot", [](const httplib::Request &req, httplib::Response &res) { normalize_snapshot(req, res); });
    server->Post("/normalize_fulfillment", [](const httplib::Request &req, httplib::Response &res) { normalize_fulfillment(req, res); });
    server->Post("/verify_config", [](const httplib::Request &req, httplib::Response &res) { verify_config(req, res); });
    server->Post("/compact_policy", [](const httplib::Request &req, httplib::Response &res) { compact_policy(req, res); });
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
