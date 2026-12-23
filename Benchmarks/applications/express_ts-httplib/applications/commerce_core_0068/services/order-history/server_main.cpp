#include <cstdlib>
#include "httplib.h"

void lookup_order(const httplib::Request &, httplib::Response &);
void annotate_ledger(const httplib::Request &, httplib::Response &);
void export_record(const httplib::Request &, httplib::Response &);
void rotate_manifest(const httplib::Request &, httplib::Response &);
void build_bundle(const httplib::Request &, httplib::Response &);
void prune_fulfillment(const httplib::Request &, httplib::Response &);
void rotate_snapshot(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/lookup_order", [](const httplib::Request &req, httplib::Response &res) { lookup_order(req, res); });
    server->Post("/annotate_ledger", [](const httplib::Request &req, httplib::Response &res) { annotate_ledger(req, res); });
    server->Post("/export_record", [](const httplib::Request &req, httplib::Response &res) { export_record(req, res); });
    server->Post("/rotate_manifest", [](const httplib::Request &req, httplib::Response &res) { rotate_manifest(req, res); });
    server->Post("/build_bundle", [](const httplib::Request &req, httplib::Response &res) { build_bundle(req, res); });
    server->Post("/prune_fulfillment", [](const httplib::Request &req, httplib::Response &res) { prune_fulfillment(req, res); });
    server->Post("/rotate_snapshot", [](const httplib::Request &req, httplib::Response &res) { rotate_snapshot(req, res); });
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
