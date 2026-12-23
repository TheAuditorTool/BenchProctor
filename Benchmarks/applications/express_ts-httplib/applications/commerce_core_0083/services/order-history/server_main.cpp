#include <cstdlib>
#include "httplib.h"

void lookup_order(const httplib::Request &, httplib::Response &);
void merge_window(const httplib::Request &, httplib::Response &);
void compact_fulfillment(const httplib::Request &, httplib::Response &);
void validate_fulfillment(const httplib::Request &, httplib::Response &);
void validate_window(const httplib::Request &, httplib::Response &);
void resolve_profile(const httplib::Request &, httplib::Response &);
void build_summary(const httplib::Request &, httplib::Response &);
void merge_threshold(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/lookup_order", [](const httplib::Request &req, httplib::Response &res) { lookup_order(req, res); });
    server->Post("/merge_window", [](const httplib::Request &req, httplib::Response &res) { merge_window(req, res); });
    server->Post("/compact_fulfillment", [](const httplib::Request &req, httplib::Response &res) { compact_fulfillment(req, res); });
    server->Post("/validate_fulfillment", [](const httplib::Request &req, httplib::Response &res) { validate_fulfillment(req, res); });
    server->Post("/validate_window", [](const httplib::Request &req, httplib::Response &res) { validate_window(req, res); });
    server->Post("/resolve_profile", [](const httplib::Request &req, httplib::Response &res) { resolve_profile(req, res); });
    server->Post("/build_summary", [](const httplib::Request &req, httplib::Response &res) { build_summary(req, res); });
    server->Post("/merge_threshold", [](const httplib::Request &req, httplib::Response &res) { merge_threshold(req, res); });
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
