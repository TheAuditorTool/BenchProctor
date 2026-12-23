#include <cstdlib>
#include "httplib.h"

void score_risk(const httplib::Request &, httplib::Response &);
void prune_digest(const httplib::Request &, httplib::Response &);
void load_screening(const httplib::Request &, httplib::Response &);
void enrich_receipt(const httplib::Request &, httplib::Response &);
void fetch_report(const httplib::Request &, httplib::Response &);
void export_screening(const httplib::Request &, httplib::Response &);
void merge_schedule(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/score_risk", [](const httplib::Request &req, httplib::Response &res) { score_risk(req, res); });
    server->Post("/prune_digest", [](const httplib::Request &req, httplib::Response &res) { prune_digest(req, res); });
    server->Post("/load_screening", [](const httplib::Request &req, httplib::Response &res) { load_screening(req, res); });
    server->Post("/enrich_receipt", [](const httplib::Request &req, httplib::Response &res) { enrich_receipt(req, res); });
    server->Post("/fetch_report", [](const httplib::Request &req, httplib::Response &res) { fetch_report(req, res); });
    server->Post("/export_screening", [](const httplib::Request &req, httplib::Response &res) { export_screening(req, res); });
    server->Post("/merge_schedule", [](const httplib::Request &req, httplib::Response &res) { merge_schedule(req, res); });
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
