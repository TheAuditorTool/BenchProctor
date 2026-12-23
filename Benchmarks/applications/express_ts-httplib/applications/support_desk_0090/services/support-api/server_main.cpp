#include <cstdlib>
#include "httplib.h"

void create_ticket(const httplib::Request &, httplib::Response &);
void compact_ticket(const httplib::Request &, httplib::Response &);
void rotate_summary(const httplib::Request &, httplib::Response &);
void format_snapshot(const httplib::Request &, httplib::Response &);
void summarize_report(const httplib::Request &, httplib::Response &);
void validate_report(const httplib::Request &, httplib::Response &);
void audit_summary(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/create_ticket", [](const httplib::Request &req, httplib::Response &res) { create_ticket(req, res); });
    server->Post("/compact_ticket", [](const httplib::Request &req, httplib::Response &res) { compact_ticket(req, res); });
    server->Post("/rotate_summary", [](const httplib::Request &req, httplib::Response &res) { rotate_summary(req, res); });
    server->Post("/format_snapshot", [](const httplib::Request &req, httplib::Response &res) { format_snapshot(req, res); });
    server->Post("/summarize_report", [](const httplib::Request &req, httplib::Response &res) { summarize_report(req, res); });
    server->Post("/validate_report", [](const httplib::Request &req, httplib::Response &res) { validate_report(req, res); });
    server->Post("/audit_summary", [](const httplib::Request &req, httplib::Response &res) { audit_summary(req, res); });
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
