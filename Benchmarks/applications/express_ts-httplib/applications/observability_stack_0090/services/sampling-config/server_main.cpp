#include <cstdlib>
#include "httplib.h"

void configure_sample(const httplib::Request &, httplib::Response &);
void resolve_metric(const httplib::Request &, httplib::Response &);
void format_metric(const httplib::Request &, httplib::Response &);
void export_roster(const httplib::Request &, httplib::Response &);
void merge_roster(const httplib::Request &, httplib::Response &);
void compact_threshold(const httplib::Request &, httplib::Response &);
void reconcile_checkpoint(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/configure_sample", [](const httplib::Request &req, httplib::Response &res) { configure_sample(req, res); });
    server->Post("/resolve_metric", [](const httplib::Request &req, httplib::Response &res) { resolve_metric(req, res); });
    server->Post("/format_metric", [](const httplib::Request &req, httplib::Response &res) { format_metric(req, res); });
    server->Post("/export_roster", [](const httplib::Request &req, httplib::Response &res) { export_roster(req, res); });
    server->Post("/merge_roster", [](const httplib::Request &req, httplib::Response &res) { merge_roster(req, res); });
    server->Post("/compact_threshold", [](const httplib::Request &req, httplib::Response &res) { compact_threshold(req, res); });
    server->Post("/reconcile_checkpoint", [](const httplib::Request &req, httplib::Response &res) { reconcile_checkpoint(req, res); });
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
