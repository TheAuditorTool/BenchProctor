#include <cstdlib>
#include "httplib.h"

void schedule_job(const httplib::Request &, httplib::Response &);
void normalize_index(const httplib::Request &, httplib::Response &);
void summarize_config(const httplib::Request &, httplib::Response &);
void normalize_report(const httplib::Request &, httplib::Response &);
void reconcile_policy(const httplib::Request &, httplib::Response &);
void render_manifest(const httplib::Request &, httplib::Response &);
void audit_batch(const httplib::Request &, httplib::Response &);
void render_bundle(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/schedule_job", [](const httplib::Request &req, httplib::Response &res) { schedule_job(req, res); });
    server->Post("/normalize_index", [](const httplib::Request &req, httplib::Response &res) { normalize_index(req, res); });
    server->Post("/summarize_config", [](const httplib::Request &req, httplib::Response &res) { summarize_config(req, res); });
    server->Post("/normalize_report", [](const httplib::Request &req, httplib::Response &res) { normalize_report(req, res); });
    server->Post("/reconcile_policy", [](const httplib::Request &req, httplib::Response &res) { reconcile_policy(req, res); });
    server->Post("/render_manifest", [](const httplib::Request &req, httplib::Response &res) { render_manifest(req, res); });
    server->Post("/audit_batch", [](const httplib::Request &req, httplib::Response &res) { audit_batch(req, res); });
    server->Post("/render_bundle", [](const httplib::Request &req, httplib::Response &res) { render_bundle(req, res); });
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
