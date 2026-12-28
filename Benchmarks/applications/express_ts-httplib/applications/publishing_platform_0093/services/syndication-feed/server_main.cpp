#include <cstdlib>
#include "httplib.h"

void push_syndication(const httplib::Request &, httplib::Response &);
void audit_article(const httplib::Request &, httplib::Response &);
void render_receipt(const httplib::Request &, httplib::Response &);
void archive_header(const httplib::Request &, httplib::Response &);
void fetch_index(const httplib::Request &, httplib::Response &);
void fetch_bundle(const httplib::Request &, httplib::Response &);
void enrich_window(const httplib::Request &, httplib::Response &);
void collect_taxonomy(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/push_syndication", [](const httplib::Request &req, httplib::Response &res) { push_syndication(req, res); });
    server->Post("/audit_article", [](const httplib::Request &req, httplib::Response &res) { audit_article(req, res); });
    server->Post("/render_receipt", [](const httplib::Request &req, httplib::Response &res) { render_receipt(req, res); });
    server->Post("/archive_header", [](const httplib::Request &req, httplib::Response &res) { archive_header(req, res); });
    server->Post("/fetch_index/(.+)", [](const httplib::Request &req, httplib::Response &res) { fetch_index(req, res); });
    server->Post("/fetch_bundle", [](const httplib::Request &req, httplib::Response &res) { fetch_bundle(req, res); });
    server->Post("/enrich_window", [](const httplib::Request &req, httplib::Response &res) { enrich_window(req, res); });
    server->Post("/collect_taxonomy", [](const httplib::Request &req, httplib::Response &res) { collect_taxonomy(req, res); });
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
