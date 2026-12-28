#include <cstdlib>
#include "httplib.h"

void send_survey(const httplib::Request &, httplib::Response &);
void export_survey(const httplib::Request &, httplib::Response &);
void publish_digest(const httplib::Request &, httplib::Response &);
void format_escalation(const httplib::Request &, httplib::Response &);
void archive_record(const httplib::Request &, httplib::Response &);
void compact_record(const httplib::Request &, httplib::Response &);
void audit_policy(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/send_survey", [](const httplib::Request &req, httplib::Response &res) { send_survey(req, res); });
    server->Post("/export_survey", [](const httplib::Request &req, httplib::Response &res) { export_survey(req, res); });
    server->Post("/publish_digest", [](const httplib::Request &req, httplib::Response &res) { publish_digest(req, res); });
    server->Post("/format_escalation", [](const httplib::Request &req, httplib::Response &res) { format_escalation(req, res); });
    server->Post("/archive_record", [](const httplib::Request &req, httplib::Response &res) { archive_record(req, res); });
    server->Post("/compact_record/(.+)", [](const httplib::Request &req, httplib::Response &res) { compact_record(req, res); });
    server->Post("/audit_policy", [](const httplib::Request &req, httplib::Response &res) { audit_policy(req, res); });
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
