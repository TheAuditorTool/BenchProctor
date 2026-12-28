#include <cstdlib>
#include "httplib.h"

void apply_watermark(const httplib::Request &, httplib::Response &);
void compact_window(const httplib::Request &, httplib::Response &);
void format_stream(const httplib::Request &, httplib::Response &);
void resolve_header(const httplib::Request &, httplib::Response &);
void build_summary(const httplib::Request &, httplib::Response &);
void render_rendition(const httplib::Request &, httplib::Response &);
void audit_threshold(const httplib::Request &, httplib::Response &);
void build_rendition(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/apply_watermark", [](const httplib::Request &req, httplib::Response &res) { apply_watermark(req, res); });
    server->Post("/compact_window", [](const httplib::Request &req, httplib::Response &res) { compact_window(req, res); });
    server->Post("/format_stream", [](const httplib::Request &req, httplib::Response &res) { format_stream(req, res); });
    server->Post("/resolve_header", [](const httplib::Request &req, httplib::Response &res) { resolve_header(req, res); });
    server->Post("/build_summary", [](const httplib::Request &req, httplib::Response &res) { build_summary(req, res); });
    server->Post("/render_rendition", [](const httplib::Request &req, httplib::Response &res) { render_rendition(req, res); });
    server->Post("/audit_threshold", [](const httplib::Request &req, httplib::Response &res) { audit_threshold(req, res); });
    server->Post("/build_rendition", [](const httplib::Request &req, httplib::Response &res) { build_rendition(req, res); });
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
