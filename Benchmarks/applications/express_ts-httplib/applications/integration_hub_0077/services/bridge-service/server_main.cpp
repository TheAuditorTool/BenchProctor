#include <cstdlib>
#include "httplib.h"

void bridge_queue(const httplib::Request &, httplib::Response &);
void compact_batch(const httplib::Request &, httplib::Response &);
void render_manifest(const httplib::Request &, httplib::Response &);
void resolve_mapping(const httplib::Request &, httplib::Response &);
void enrich_webhook(const httplib::Request &, httplib::Response &);
void audit_partner(const httplib::Request &, httplib::Response &);
void archive_mapping(const httplib::Request &, httplib::Response &);
void fetch_digest(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/bridge_queue", [](const httplib::Request &req, httplib::Response &res) { bridge_queue(req, res); });
    server->Post("/compact_batch", [](const httplib::Request &req, httplib::Response &res) { compact_batch(req, res); });
    server->Post("/render_manifest", [](const httplib::Request &req, httplib::Response &res) { render_manifest(req, res); });
    server->Post("/resolve_mapping", [](const httplib::Request &req, httplib::Response &res) { resolve_mapping(req, res); });
    server->Post("/enrich_webhook", [](const httplib::Request &req, httplib::Response &res) { enrich_webhook(req, res); });
    server->Post("/audit_partner", [](const httplib::Request &req, httplib::Response &res) { audit_partner(req, res); });
    server->Post("/archive_mapping", [](const httplib::Request &req, httplib::Response &res) { archive_mapping(req, res); });
    server->Post("/fetch_digest", [](const httplib::Request &req, httplib::Response &res) { fetch_digest(req, res); });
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
