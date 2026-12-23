#include <cstdlib>
#include "httplib.h"

void convert_fx(const httplib::Request &, httplib::Response &);
void render_threshold(const httplib::Request &, httplib::Response &);
void publish_roster(const httplib::Request &, httplib::Response &);
void annotate_header(const httplib::Request &, httplib::Response &);
void enrich_mandate(const httplib::Request &, httplib::Response &);
void resolve_profile(const httplib::Request &, httplib::Response &);
void export_digest(const httplib::Request &, httplib::Response &);
void enrich_snapshot(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/convert_fx", [](const httplib::Request &req, httplib::Response &res) { convert_fx(req, res); });
    server->Post("/render_threshold", [](const httplib::Request &req, httplib::Response &res) { render_threshold(req, res); });
    server->Post("/publish_roster", [](const httplib::Request &req, httplib::Response &res) { publish_roster(req, res); });
    server->Post("/annotate_header", [](const httplib::Request &req, httplib::Response &res) { annotate_header(req, res); });
    server->Post("/enrich_mandate", [](const httplib::Request &req, httplib::Response &res) { enrich_mandate(req, res); });
    server->Post("/resolve_profile", [](const httplib::Request &req, httplib::Response &res) { resolve_profile(req, res); });
    server->Post("/export_digest", [](const httplib::Request &req, httplib::Response &res) { export_digest(req, res); });
    server->Post("/enrich_snapshot", [](const httplib::Request &req, httplib::Response &res) { enrich_snapshot(req, res); });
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
