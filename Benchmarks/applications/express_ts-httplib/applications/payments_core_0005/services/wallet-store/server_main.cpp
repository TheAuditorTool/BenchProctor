#include <cstdlib>
#include "httplib.h"

void credit_wallet(const httplib::Request &, httplib::Response &);
void annotate_dispute(const httplib::Request &, httplib::Response &);
void normalize_roster(const httplib::Request &, httplib::Response &);
void validate_summary(const httplib::Request &, httplib::Response &);
void normalize_wallet(const httplib::Request &, httplib::Response &);
void prune_ledger(const httplib::Request &, httplib::Response &);
void merge_window(const httplib::Request &, httplib::Response &);
void summarize_ledger(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/credit_wallet", [](const httplib::Request &req, httplib::Response &res) { credit_wallet(req, res); });
    server->Post("/annotate_dispute", [](const httplib::Request &req, httplib::Response &res) { annotate_dispute(req, res); });
    server->Post("/normalize_roster", [](const httplib::Request &req, httplib::Response &res) { normalize_roster(req, res); });
    server->Post("/validate_summary", [](const httplib::Request &req, httplib::Response &res) { validate_summary(req, res); });
    server->Post("/normalize_wallet", [](const httplib::Request &req, httplib::Response &res) { normalize_wallet(req, res); });
    server->Post("/prune_ledger", [](const httplib::Request &req, httplib::Response &res) { prune_ledger(req, res); });
    server->Post("/merge_window/(.+)", [](const httplib::Request &req, httplib::Response &res) { merge_window(req, res); });
    server->Post("/summarize_ledger", [](const httplib::Request &req, httplib::Response &res) { summarize_ledger(req, res); });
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
