#include <cstdlib>
#include "httplib.h"

void ship_log(const httplib::Request &, httplib::Response &);
void enrich_schedule(const httplib::Request &, httplib::Response &);
void collect_checkpoint(const httplib::Request &, httplib::Response &);
void export_alert(const httplib::Request &, httplib::Response &);
void render_batch(const httplib::Request &, httplib::Response &);
void reconcile_summary(const httplib::Request &, httplib::Response &);
void resolve_batch(const httplib::Request &, httplib::Response &);
void merge_trace(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/ship_log", [](const httplib::Request &req, httplib::Response &res) { ship_log(req, res); });
    server->Post("/enrich_schedule", [](const httplib::Request &req, httplib::Response &res) { enrich_schedule(req, res); });
    server->Post("/collect_checkpoint", [](const httplib::Request &req, httplib::Response &res) { collect_checkpoint(req, res); });
    server->Post("/export_alert", [](const httplib::Request &req, httplib::Response &res) { export_alert(req, res); });
    server->Post("/render_batch", [](const httplib::Request &req, httplib::Response &res) { render_batch(req, res); });
    server->Post("/reconcile_summary", [](const httplib::Request &req, httplib::Response &res) { reconcile_summary(req, res); });
    server->Post("/resolve_batch", [](const httplib::Request &req, httplib::Response &res) { resolve_batch(req, res); });
    server->Post("/merge_trace", [](const httplib::Request &req, httplib::Response &res) { merge_trace(req, res); });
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
