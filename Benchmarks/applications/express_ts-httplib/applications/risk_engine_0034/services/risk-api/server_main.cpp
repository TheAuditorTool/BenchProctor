#include <cstdlib>
#include "httplib.h"

void score_risk(const httplib::Request &, httplib::Response &);
void prune_digest(const httplib::Request &, httplib::Response &);
void summarize_batch(const httplib::Request &, httplib::Response &);
void normalize_ledger(const httplib::Request &, httplib::Response &);
void enrich_screening(const httplib::Request &, httplib::Response &);
void normalize_batch(const httplib::Request &, httplib::Response &);
void summarize_snapshot(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/score_risk", [](const httplib::Request &req, httplib::Response &res) { score_risk(req, res); });
    server->Post("/prune_digest", [](const httplib::Request &req, httplib::Response &res) { prune_digest(req, res); });
    server->Post("/summarize_batch", [](const httplib::Request &req, httplib::Response &res) { summarize_batch(req, res); });
    server->Post("/normalize_ledger", [](const httplib::Request &req, httplib::Response &res) { normalize_ledger(req, res); });
    server->Post("/enrich_screening", [](const httplib::Request &req, httplib::Response &res) { enrich_screening(req, res); });
    server->Post("/normalize_batch", [](const httplib::Request &req, httplib::Response &res) { normalize_batch(req, res); });
    server->Post("/summarize_snapshot", [](const httplib::Request &req, httplib::Response &res) { summarize_snapshot(req, res); });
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
