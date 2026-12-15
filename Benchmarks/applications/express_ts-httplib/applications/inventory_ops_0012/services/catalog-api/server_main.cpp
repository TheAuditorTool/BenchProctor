#include <cstdlib>
#include "httplib.h"

void lookup_sku(const httplib::Request &, httplib::Response &);
void validate_bundle(const httplib::Request &, httplib::Response &);
void fetch_manifest(const httplib::Request &, httplib::Response &);
void enrich_batch(const httplib::Request &, httplib::Response &);
void compact_summary(const httplib::Request &, httplib::Response &);
void export_schedule(const httplib::Request &, httplib::Response &);
void publish_schedule(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/lookup_sku", [](const httplib::Request &req, httplib::Response &res) { lookup_sku(req, res); });
    server->Post("/validate_bundle", [](const httplib::Request &req, httplib::Response &res) { validate_bundle(req, res); });
    server->Post("/fetch_manifest", [](const httplib::Request &req, httplib::Response &res) { fetch_manifest(req, res); });
    server->Post("/enrich_batch", [](const httplib::Request &req, httplib::Response &res) { enrich_batch(req, res); });
    server->Post("/compact_summary", [](const httplib::Request &req, httplib::Response &res) { compact_summary(req, res); });
    server->Post("/export_schedule", [](const httplib::Request &req, httplib::Response &res) { export_schedule(req, res); });
    server->Post("/publish_schedule", [](const httplib::Request &req, httplib::Response &res) { publish_schedule(req, res); });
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
