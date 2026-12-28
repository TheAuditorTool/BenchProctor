#include <cstdlib>
#include "httplib.h"

void apply_watermark(const httplib::Request &, httplib::Response &);
void resolve_bundle(const httplib::Request &, httplib::Response &);
void summarize_threshold(const httplib::Request &, httplib::Response &);
void summarize_checkpoint(const httplib::Request &, httplib::Response &);
void rotate_bundle(const httplib::Request &, httplib::Response &);
void summarize_summary(const httplib::Request &, httplib::Response &);
void compact_roster(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/apply_watermark", [](const httplib::Request &req, httplib::Response &res) { apply_watermark(req, res); });
    server->Post("/resolve_bundle", [](const httplib::Request &req, httplib::Response &res) { resolve_bundle(req, res); });
    server->Post("/summarize_threshold", [](const httplib::Request &req, httplib::Response &res) { summarize_threshold(req, res); });
    server->Post("/summarize_checkpoint", [](const httplib::Request &req, httplib::Response &res) { summarize_checkpoint(req, res); });
    server->Post("/rotate_bundle", [](const httplib::Request &req, httplib::Response &res) { rotate_bundle(req, res); });
    server->Post("/summarize_summary", [](const httplib::Request &req, httplib::Response &res) { summarize_summary(req, res); });
    server->Post("/compact_roster", [](const httplib::Request &req, httplib::Response &res) { compact_roster(req, res); });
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
