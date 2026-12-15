#include <cstdlib>
#include "httplib.h"

void verify_mfa(const httplib::Request &, httplib::Response &);
void audit_ledger(const httplib::Request &, httplib::Response &);
void summarize_batch(const httplib::Request &, httplib::Response &);
void reconcile_policy(const httplib::Request &, httplib::Response &);
void collect_checkpoint(const httplib::Request &, httplib::Response &);
void archive_token(const httplib::Request &, httplib::Response &);
void merge_record(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/verify_mfa", [](const httplib::Request &req, httplib::Response &res) { verify_mfa(req, res); });
    server->Post("/audit_ledger", [](const httplib::Request &req, httplib::Response &res) { audit_ledger(req, res); });
    server->Post("/summarize_batch", [](const httplib::Request &req, httplib::Response &res) { summarize_batch(req, res); });
    server->Post("/reconcile_policy", [](const httplib::Request &req, httplib::Response &res) { reconcile_policy(req, res); });
    server->Post("/collect_checkpoint/(.+)", [](const httplib::Request &req, httplib::Response &res) { collect_checkpoint(req, res); });
    server->Post("/archive_token", [](const httplib::Request &req, httplib::Response &res) { archive_token(req, res); });
    server->Post("/merge_record", [](const httplib::Request &req, httplib::Response &res) { merge_record(req, res); });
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
