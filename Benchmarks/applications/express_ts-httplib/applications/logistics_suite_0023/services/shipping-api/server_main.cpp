#include <cstdlib>
#include "httplib.h"

void quote_shipment(const httplib::Request &, httplib::Response &);
void resolve_digest(const httplib::Request &, httplib::Response &);
void format_label(const httplib::Request &, httplib::Response &);
void enrich_carrier(const httplib::Request &, httplib::Response &);
void audit_digest(const httplib::Request &, httplib::Response &);
void compact_summary(const httplib::Request &, httplib::Response &);
void annotate_roster(const httplib::Request &, httplib::Response &);
void enrich_config(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/quote_shipment", [](const httplib::Request &req, httplib::Response &res) { quote_shipment(req, res); });
    server->Post("/resolve_digest", [](const httplib::Request &req, httplib::Response &res) { resolve_digest(req, res); });
    server->Post("/format_label", [](const httplib::Request &req, httplib::Response &res) { format_label(req, res); });
    server->Post("/enrich_carrier", [](const httplib::Request &req, httplib::Response &res) { enrich_carrier(req, res); });
    server->Post("/audit_digest", [](const httplib::Request &req, httplib::Response &res) { audit_digest(req, res); });
    server->Post("/compact_summary", [](const httplib::Request &req, httplib::Response &res) { compact_summary(req, res); });
    server->Post("/annotate_roster", [](const httplib::Request &req, httplib::Response &res) { annotate_roster(req, res); });
    server->Post("/enrich_config", [](const httplib::Request &req, httplib::Response &res) { enrich_config(req, res); });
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
