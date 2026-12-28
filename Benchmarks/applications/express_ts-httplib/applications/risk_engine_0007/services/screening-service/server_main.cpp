#include <cstdlib>
#include "httplib.h"

void run_screening(const httplib::Request &, httplib::Response &);
void load_snapshot(const httplib::Request &, httplib::Response &);
void archive_record(const httplib::Request &, httplib::Response &);
void publish_threshold(const httplib::Request &, httplib::Response &);
void export_manifest(const httplib::Request &, httplib::Response &);
void reconcile_screening(const httplib::Request &, httplib::Response &);
void audit_report(const httplib::Request &, httplib::Response &);
void resolve_record(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/run_screening", [](const httplib::Request &req, httplib::Response &res) { run_screening(req, res); });
    server->Post("/load_snapshot", [](const httplib::Request &req, httplib::Response &res) { load_snapshot(req, res); });
    server->Post("/archive_record", [](const httplib::Request &req, httplib::Response &res) { archive_record(req, res); });
    server->Post("/publish_threshold", [](const httplib::Request &req, httplib::Response &res) { publish_threshold(req, res); });
    server->Post("/export_manifest", [](const httplib::Request &req, httplib::Response &res) { export_manifest(req, res); });
    server->Post("/reconcile_screening", [](const httplib::Request &req, httplib::Response &res) { reconcile_screening(req, res); });
    server->Post("/audit_report", [](const httplib::Request &req, httplib::Response &res) { audit_report(req, res); });
    server->Post("/resolve_record", [](const httplib::Request &req, httplib::Response &res) { resolve_record(req, res); });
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
