#include <cstdlib>
#include "httplib.h"

void push_syndication(const httplib::Request &, httplib::Response &);
void collect_snapshot(const httplib::Request &, httplib::Response &);
void verify_manifest(const httplib::Request &, httplib::Response &);
void normalize_profile(const httplib::Request &, httplib::Response &);
void load_checkpoint(const httplib::Request &, httplib::Response &);
void reconcile_bundle(const httplib::Request &, httplib::Response &);
void compact_index(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/push_syndication", [](const httplib::Request &req, httplib::Response &res) { push_syndication(req, res); });
    server->Post("/collect_snapshot", [](const httplib::Request &req, httplib::Response &res) { collect_snapshot(req, res); });
    server->Post("/verify_manifest", [](const httplib::Request &req, httplib::Response &res) { verify_manifest(req, res); });
    server->Post("/normalize_profile/(.+)", [](const httplib::Request &req, httplib::Response &res) { normalize_profile(req, res); });
    server->Post("/load_checkpoint", [](const httplib::Request &req, httplib::Response &res) { load_checkpoint(req, res); });
    server->Post("/reconcile_bundle", [](const httplib::Request &req, httplib::Response &res) { reconcile_bundle(req, res); });
    server->Post("/compact_index", [](const httplib::Request &req, httplib::Response &res) { compact_index(req, res); });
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
