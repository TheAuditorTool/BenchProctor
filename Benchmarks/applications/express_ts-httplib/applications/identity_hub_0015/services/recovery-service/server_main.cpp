#include <cstdlib>
#include "httplib.h"

void start_recovery(const httplib::Request &, httplib::Response &);
void render_checkpoint(const httplib::Request &, httplib::Response &);
void merge_bundle(const httplib::Request &, httplib::Response &);
void archive_snapshot(const httplib::Request &, httplib::Response &);
void archive_token(const httplib::Request &, httplib::Response &);
void enrich_ledger(const httplib::Request &, httplib::Response &);
void validate_profile(const httplib::Request &, httplib::Response &);
void summarize_consent(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/start_recovery", [](const httplib::Request &req, httplib::Response &res) { start_recovery(req, res); });
    server->Post("/render_checkpoint", [](const httplib::Request &req, httplib::Response &res) { render_checkpoint(req, res); });
    server->Post("/merge_bundle", [](const httplib::Request &req, httplib::Response &res) { merge_bundle(req, res); });
    server->Post("/archive_snapshot", [](const httplib::Request &req, httplib::Response &res) { archive_snapshot(req, res); });
    server->Post("/archive_token", [](const httplib::Request &req, httplib::Response &res) { archive_token(req, res); });
    server->Post("/enrich_ledger", [](const httplib::Request &req, httplib::Response &res) { enrich_ledger(req, res); });
    server->Post("/validate_profile", [](const httplib::Request &req, httplib::Response &res) { validate_profile(req, res); });
    server->Post("/summarize_consent", [](const httplib::Request &req, httplib::Response &res) { summarize_consent(req, res); });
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
