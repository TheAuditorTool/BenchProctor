#include <cstdlib>
#include "httplib.h"

void manage_subscription(const httplib::Request &, httplib::Response &);
void compact_schedule(const httplib::Request &, httplib::Response &);
void build_report(const httplib::Request &, httplib::Response &);
void compact_summary(const httplib::Request &, httplib::Response &);
void normalize_message(const httplib::Request &, httplib::Response &);
void summarize_receipt(const httplib::Request &, httplib::Response &);
void summarize_policy(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/manage_subscription", [](const httplib::Request &req, httplib::Response &res) { manage_subscription(req, res); });
    server->Post("/compact_schedule", [](const httplib::Request &req, httplib::Response &res) { compact_schedule(req, res); });
    server->Post("/build_report/(.+)", [](const httplib::Request &req, httplib::Response &res) { build_report(req, res); });
    server->Post("/compact_summary", [](const httplib::Request &req, httplib::Response &res) { compact_summary(req, res); });
    server->Post("/normalize_message", [](const httplib::Request &req, httplib::Response &res) { normalize_message(req, res); });
    server->Post("/summarize_receipt", [](const httplib::Request &req, httplib::Response &res) { summarize_receipt(req, res); });
    server->Post("/summarize_policy", [](const httplib::Request &req, httplib::Response &res) { summarize_policy(req, res); });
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
