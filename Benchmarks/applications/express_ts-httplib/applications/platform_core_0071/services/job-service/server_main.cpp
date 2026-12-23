#include <cstdlib>
#include "httplib.h"

void schedule_job(const httplib::Request &, httplib::Response &);
void enrich_header(const httplib::Request &, httplib::Response &);
void reconcile_digest(const httplib::Request &, httplib::Response &);
void annotate_ledger(const httplib::Request &, httplib::Response &);
void merge_index(const httplib::Request &, httplib::Response &);
void load_manifest(const httplib::Request &, httplib::Response &);
void archive_batch(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/schedule_job", [](const httplib::Request &req, httplib::Response &res) { schedule_job(req, res); });
    server->Post("/enrich_header", [](const httplib::Request &req, httplib::Response &res) { enrich_header(req, res); });
    server->Post("/reconcile_digest", [](const httplib::Request &req, httplib::Response &res) { reconcile_digest(req, res); });
    server->Post("/annotate_ledger", [](const httplib::Request &req, httplib::Response &res) { annotate_ledger(req, res); });
    server->Post("/merge_index", [](const httplib::Request &req, httplib::Response &res) { merge_index(req, res); });
    server->Post("/load_manifest", [](const httplib::Request &req, httplib::Response &res) { load_manifest(req, res); });
    server->Post("/archive_batch", [](const httplib::Request &req, httplib::Response &res) { archive_batch(req, res); });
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
