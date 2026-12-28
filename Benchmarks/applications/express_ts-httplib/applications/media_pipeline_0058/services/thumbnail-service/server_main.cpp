#include <cstdlib>
#include "httplib.h"

void render_thumbnail(const httplib::Request &, httplib::Response &);
void normalize_rendition(const httplib::Request &, httplib::Response &);
void resolve_roster(const httplib::Request &, httplib::Response &);
void resolve_profile(const httplib::Request &, httplib::Response &);
void rotate_index(const httplib::Request &, httplib::Response &);
void build_header(const httplib::Request &, httplib::Response &);
void summarize_asset(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/render_thumbnail", [](const httplib::Request &req, httplib::Response &res) { render_thumbnail(req, res); });
    server->Post("/normalize_rendition", [](const httplib::Request &req, httplib::Response &res) { normalize_rendition(req, res); });
    server->Post("/resolve_roster", [](const httplib::Request &req, httplib::Response &res) { resolve_roster(req, res); });
    server->Post("/resolve_profile", [](const httplib::Request &req, httplib::Response &res) { resolve_profile(req, res); });
    server->Post("/rotate_index", [](const httplib::Request &req, httplib::Response &res) { rotate_index(req, res); });
    server->Post("/build_header", [](const httplib::Request &req, httplib::Response &res) { build_header(req, res); });
    server->Post("/summarize_asset", [](const httplib::Request &req, httplib::Response &res) { summarize_asset(req, res); });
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
