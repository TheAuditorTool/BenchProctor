#include <cstdlib>
#include "httplib.h"

void verify_mfa(const httplib::Request &, httplib::Response &);
void enrich_checkpoint(const httplib::Request &, httplib::Response &);
void load_digest(const httplib::Request &, httplib::Response &);
void load_manifest(const httplib::Request &, httplib::Response &);
void build_schedule(const httplib::Request &, httplib::Response &);
void fetch_ledger(const httplib::Request &, httplib::Response &);
void normalize_receipt(const httplib::Request &, httplib::Response &);
void summarize_report(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/verify_mfa", [](const httplib::Request &req, httplib::Response &res) { verify_mfa(req, res); });
    server->Post("/enrich_checkpoint", [](const httplib::Request &req, httplib::Response &res) { enrich_checkpoint(req, res); });
    server->Post("/load_digest", [](const httplib::Request &req, httplib::Response &res) { load_digest(req, res); });
    server->Post("/load_manifest", [](const httplib::Request &req, httplib::Response &res) { load_manifest(req, res); });
    server->Post("/build_schedule", [](const httplib::Request &req, httplib::Response &res) { build_schedule(req, res); });
    server->Post("/fetch_ledger", [](const httplib::Request &req, httplib::Response &res) { fetch_ledger(req, res); });
    server->Post("/normalize_receipt", [](const httplib::Request &req, httplib::Response &res) { normalize_receipt(req, res); });
    server->Post("/summarize_report", [](const httplib::Request &req, httplib::Response &res) { summarize_report(req, res); });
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
