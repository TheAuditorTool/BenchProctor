#include <cstdlib>
#include "httplib.h"

void enforce_quota(const httplib::Request &, httplib::Response &);
void render_digest(const httplib::Request &, httplib::Response &);
void resolve_threshold(const httplib::Request &, httplib::Response &);
void audit_config(const httplib::Request &, httplib::Response &);
void fetch_roster(const httplib::Request &, httplib::Response &);
void format_receipt(const httplib::Request &, httplib::Response &);
void collect_policy(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/enforce_quota", [](const httplib::Request &req, httplib::Response &res) { enforce_quota(req, res); });
    server->Post("/render_digest", [](const httplib::Request &req, httplib::Response &res) { render_digest(req, res); });
    server->Post("/resolve_threshold", [](const httplib::Request &req, httplib::Response &res) { resolve_threshold(req, res); });
    server->Post("/audit_config", [](const httplib::Request &req, httplib::Response &res) { audit_config(req, res); });
    server->Post("/fetch_roster", [](const httplib::Request &req, httplib::Response &res) { fetch_roster(req, res); });
    server->Post("/format_receipt", [](const httplib::Request &req, httplib::Response &res) { format_receipt(req, res); });
    server->Post("/collect_policy", [](const httplib::Request &req, httplib::Response &res) { collect_policy(req, res); });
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
