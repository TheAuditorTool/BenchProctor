#include <cstdlib>
#include "httplib.h"

void route_ticket(const httplib::Request &, httplib::Response &);
void summarize_threshold(const httplib::Request &, httplib::Response &);
void merge_report(const httplib::Request &, httplib::Response &);
void format_profile(const httplib::Request &, httplib::Response &);
void validate_digest(const httplib::Request &, httplib::Response &);
void summarize_config(const httplib::Request &, httplib::Response &);
void reconcile_manifest(const httplib::Request &, httplib::Response &);
void export_escalation(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/route_ticket", [](const httplib::Request &req, httplib::Response &res) { route_ticket(req, res); });
    server->Post("/summarize_threshold", [](const httplib::Request &req, httplib::Response &res) { summarize_threshold(req, res); });
    server->Post("/merge_report", [](const httplib::Request &req, httplib::Response &res) { merge_report(req, res); });
    server->Post("/format_profile", [](const httplib::Request &req, httplib::Response &res) { format_profile(req, res); });
    server->Post("/validate_digest", [](const httplib::Request &req, httplib::Response &res) { validate_digest(req, res); });
    server->Post("/summarize_config", [](const httplib::Request &req, httplib::Response &res) { summarize_config(req, res); });
    server->Post("/reconcile_manifest", [](const httplib::Request &req, httplib::Response &res) { reconcile_manifest(req, res); });
    server->Post("/export_escalation", [](const httplib::Request &req, httplib::Response &res) { export_escalation(req, res); });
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
