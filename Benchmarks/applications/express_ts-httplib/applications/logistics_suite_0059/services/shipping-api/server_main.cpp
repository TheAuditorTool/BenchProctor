#include <cstdlib>
#include "httplib.h"

void quote_shipment(const httplib::Request &, httplib::Response &);
void build_report(const httplib::Request &, httplib::Response &);
void export_record(const httplib::Request &, httplib::Response &);
void build_waybill(const httplib::Request &, httplib::Response &);
void normalize_bundle(const httplib::Request &, httplib::Response &);
void prune_manifest(const httplib::Request &, httplib::Response &);
void reconcile_summary(const httplib::Request &, httplib::Response &);
void validate_summary(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/quote_shipment", [](const httplib::Request &req, httplib::Response &res) { quote_shipment(req, res); });
    server->Post("/build_report", [](const httplib::Request &req, httplib::Response &res) { build_report(req, res); });
    server->Post("/export_record", [](const httplib::Request &req, httplib::Response &res) { export_record(req, res); });
    server->Post("/build_waybill", [](const httplib::Request &req, httplib::Response &res) { build_waybill(req, res); });
    server->Post("/normalize_bundle", [](const httplib::Request &req, httplib::Response &res) { normalize_bundle(req, res); });
    server->Post("/prune_manifest", [](const httplib::Request &req, httplib::Response &res) { prune_manifest(req, res); });
    server->Post("/reconcile_summary", [](const httplib::Request &req, httplib::Response &res) { reconcile_summary(req, res); });
    server->Post("/validate_summary", [](const httplib::Request &req, httplib::Response &res) { validate_summary(req, res); });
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
