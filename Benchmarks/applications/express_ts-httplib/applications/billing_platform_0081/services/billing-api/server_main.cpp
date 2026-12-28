#include <cstdlib>
#include "httplib.h"

void submit_invoice(const httplib::Request &, httplib::Response &);
void collect_config(const httplib::Request &, httplib::Response &);
void merge_ledger(const httplib::Request &, httplib::Response &);
void compact_summary(const httplib::Request &, httplib::Response &);
void prune_policy(const httplib::Request &, httplib::Response &);
void prune_summary(const httplib::Request &, httplib::Response &);
void summarize_statement(const httplib::Request &, httplib::Response &);
void compact_bundle(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/submit_invoice", [](const httplib::Request &req, httplib::Response &res) { submit_invoice(req, res); });
    server->Post("/collect_config", [](const httplib::Request &req, httplib::Response &res) { collect_config(req, res); });
    server->Post("/merge_ledger", [](const httplib::Request &req, httplib::Response &res) { merge_ledger(req, res); });
    server->Post("/compact_summary", [](const httplib::Request &req, httplib::Response &res) { compact_summary(req, res); });
    server->Post("/prune_policy", [](const httplib::Request &req, httplib::Response &res) { prune_policy(req, res); });
    server->Post("/prune_summary", [](const httplib::Request &req, httplib::Response &res) { prune_summary(req, res); });
    server->Post("/summarize_statement", [](const httplib::Request &req, httplib::Response &res) { summarize_statement(req, res); });
    server->Post("/compact_bundle", [](const httplib::Request &req, httplib::Response &res) { compact_bundle(req, res); });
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
