#include <cstdlib>
#include "httplib.h"

void quote_shipment(const httplib::Request &, httplib::Response &);
void compact_roster(const httplib::Request &, httplib::Response &);
void export_checkpoint(const httplib::Request &, httplib::Response &);
void normalize_checkpoint(const httplib::Request &, httplib::Response &);
void fetch_manifest(const httplib::Request &, httplib::Response &);
void render_index(const httplib::Request &, httplib::Response &);
void collect_bundle(const httplib::Request &, httplib::Response &);
void collect_carrier(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/quote_shipment", [](const httplib::Request &req, httplib::Response &res) { quote_shipment(req, res); });
    server->Post("/compact_roster", [](const httplib::Request &req, httplib::Response &res) { compact_roster(req, res); });
    server->Post("/export_checkpoint", [](const httplib::Request &req, httplib::Response &res) { export_checkpoint(req, res); });
    server->Post("/normalize_checkpoint", [](const httplib::Request &req, httplib::Response &res) { normalize_checkpoint(req, res); });
    server->Post("/fetch_manifest", [](const httplib::Request &req, httplib::Response &res) { fetch_manifest(req, res); });
    server->Post("/render_index", [](const httplib::Request &req, httplib::Response &res) { render_index(req, res); });
    server->Post("/collect_bundle", [](const httplib::Request &req, httplib::Response &res) { collect_bundle(req, res); });
    server->Post("/collect_carrier", [](const httplib::Request &req, httplib::Response &res) { collect_carrier(req, res); });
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
