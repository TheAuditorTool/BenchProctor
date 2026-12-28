#include <cstdlib>
#include "httplib.h"

void extract_caption(const httplib::Request &, httplib::Response &);
void enrich_policy(const httplib::Request &, httplib::Response &);
void resolve_snapshot(const httplib::Request &, httplib::Response &);
void rotate_ledger(const httplib::Request &, httplib::Response &);
void export_threshold(const httplib::Request &, httplib::Response &);
void verify_asset(const httplib::Request &, httplib::Response &);
void prune_config(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/extract_caption", [](const httplib::Request &req, httplib::Response &res) { extract_caption(req, res); });
    server->Post("/enrich_policy", [](const httplib::Request &req, httplib::Response &res) { enrich_policy(req, res); });
    server->Post("/resolve_snapshot", [](const httplib::Request &req, httplib::Response &res) { resolve_snapshot(req, res); });
    server->Post("/rotate_ledger", [](const httplib::Request &req, httplib::Response &res) { rotate_ledger(req, res); });
    server->Post("/export_threshold", [](const httplib::Request &req, httplib::Response &res) { export_threshold(req, res); });
    server->Post("/verify_asset", [](const httplib::Request &req, httplib::Response &res) { verify_asset(req, res); });
    server->Post("/prune_config", [](const httplib::Request &req, httplib::Response &res) { prune_config(req, res); });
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
