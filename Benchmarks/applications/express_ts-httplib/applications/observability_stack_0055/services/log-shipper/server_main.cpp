#include <cstdlib>
#include "httplib.h"

void ship_log(const httplib::Request &, httplib::Response &);
void publish_index(const httplib::Request &, httplib::Response &);
void build_trace(const httplib::Request &, httplib::Response &);
void merge_window(const httplib::Request &, httplib::Response &);
void summarize_threshold(const httplib::Request &, httplib::Response &);
void compact_alert(const httplib::Request &, httplib::Response &);
void validate_header(const httplib::Request &, httplib::Response &);
void merge_metric(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/ship_log", [](const httplib::Request &req, httplib::Response &res) { ship_log(req, res); });
    server->Post("/publish_index", [](const httplib::Request &req, httplib::Response &res) { publish_index(req, res); });
    server->Post("/build_trace", [](const httplib::Request &req, httplib::Response &res) { build_trace(req, res); });
    server->Post("/merge_window", [](const httplib::Request &req, httplib::Response &res) { merge_window(req, res); });
    server->Post("/summarize_threshold", [](const httplib::Request &req, httplib::Response &res) { summarize_threshold(req, res); });
    server->Post("/compact_alert", [](const httplib::Request &req, httplib::Response &res) { compact_alert(req, res); });
    server->Post("/validate_header", [](const httplib::Request &req, httplib::Response &res) { validate_header(req, res); });
    server->Post("/merge_metric", [](const httplib::Request &req, httplib::Response &res) { merge_metric(req, res); });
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
