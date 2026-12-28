#include <cstdlib>
#include "httplib.h"

void store_archive(const httplib::Request &, httplib::Response &);
void compact_batch(const httplib::Request &, httplib::Response &);
void publish_bundle(const httplib::Request &, httplib::Response &);
void enrich_receipt(const httplib::Request &, httplib::Response &);
void enrich_bundle(const httplib::Request &, httplib::Response &);
void resolve_checkpoint(const httplib::Request &, httplib::Response &);
void prune_redaction(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/store_archive", [](const httplib::Request &req, httplib::Response &res) { store_archive(req, res); });
    server->Post("/compact_batch", [](const httplib::Request &req, httplib::Response &res) { compact_batch(req, res); });
    server->Post("/publish_bundle", [](const httplib::Request &req, httplib::Response &res) { publish_bundle(req, res); });
    server->Post("/enrich_receipt", [](const httplib::Request &req, httplib::Response &res) { enrich_receipt(req, res); });
    server->Post("/enrich_bundle", [](const httplib::Request &req, httplib::Response &res) { enrich_bundle(req, res); });
    server->Post("/resolve_checkpoint", [](const httplib::Request &req, httplib::Response &res) { resolve_checkpoint(req, res); });
    server->Post("/prune_redaction", [](const httplib::Request &req, httplib::Response &res) { prune_redaction(req, res); });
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
