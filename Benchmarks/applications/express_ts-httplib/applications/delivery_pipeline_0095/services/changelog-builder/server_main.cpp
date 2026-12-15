#include <cstdlib>
#include "httplib.h"

void build_changelog(const httplib::Request &, httplib::Response &);
void build_canary(const httplib::Request &, httplib::Response &);
void load_policy(const httplib::Request &, httplib::Response &);
void format_digest(const httplib::Request &, httplib::Response &);
void prune_summary(const httplib::Request &, httplib::Response &);
void prune_receipt(const httplib::Request &, httplib::Response &);
void reconcile_policy(const httplib::Request &, httplib::Response &);
void rotate_header(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/build_changelog", [](const httplib::Request &req, httplib::Response &res) { build_changelog(req, res); });
    server->Post("/build_canary", [](const httplib::Request &req, httplib::Response &res) { build_canary(req, res); });
    server->Post("/load_policy", [](const httplib::Request &req, httplib::Response &res) { load_policy(req, res); });
    server->Post("/format_digest", [](const httplib::Request &req, httplib::Response &res) { format_digest(req, res); });
    server->Post("/prune_summary", [](const httplib::Request &req, httplib::Response &res) { prune_summary(req, res); });
    server->Post("/prune_receipt", [](const httplib::Request &req, httplib::Response &res) { prune_receipt(req, res); });
    server->Post("/reconcile_policy", [](const httplib::Request &req, httplib::Response &res) { reconcile_policy(req, res); });
    server->Post("/rotate_header", [](const httplib::Request &req, httplib::Response &res) { rotate_header(req, res); });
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
