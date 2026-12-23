#include <cstdlib>
#include "httplib.h"

void dispatch_carrier(const httplib::Request &, httplib::Response &);
void reconcile_ledger(const httplib::Request &, httplib::Response &);
void rotate_record(const httplib::Request &, httplib::Response &);
void build_receipt(const httplib::Request &, httplib::Response &);
void export_carrier(const httplib::Request &, httplib::Response &);
void enrich_threshold(const httplib::Request &, httplib::Response &);
void reconcile_schedule(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/dispatch_carrier", [](const httplib::Request &req, httplib::Response &res) { dispatch_carrier(req, res); });
    server->Post("/reconcile_ledger", [](const httplib::Request &req, httplib::Response &res) { reconcile_ledger(req, res); });
    server->Post("/rotate_record", [](const httplib::Request &req, httplib::Response &res) { rotate_record(req, res); });
    server->Post("/build_receipt", [](const httplib::Request &req, httplib::Response &res) { build_receipt(req, res); });
    server->Post("/export_carrier", [](const httplib::Request &req, httplib::Response &res) { export_carrier(req, res); });
    server->Post("/enrich_threshold", [](const httplib::Request &req, httplib::Response &res) { enrich_threshold(req, res); });
    server->Post("/reconcile_schedule", [](const httplib::Request &req, httplib::Response &res) { reconcile_schedule(req, res); });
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
