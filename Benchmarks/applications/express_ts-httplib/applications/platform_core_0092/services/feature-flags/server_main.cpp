#include <cstdlib>
#include "httplib.h"

void evaluate_flag(const httplib::Request &, httplib::Response &);
void summarize_bundle(const httplib::Request &, httplib::Response &);
void summarize_index(const httplib::Request &, httplib::Response &);
void export_bundle(const httplib::Request &, httplib::Response &);
void prune_snapshot(const httplib::Request &, httplib::Response &);
void publish_roster(const httplib::Request &, httplib::Response &);
void load_flag(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/evaluate_flag", [](const httplib::Request &req, httplib::Response &res) { evaluate_flag(req, res); });
    server->Post("/summarize_bundle", [](const httplib::Request &req, httplib::Response &res) { summarize_bundle(req, res); });
    server->Post("/summarize_index", [](const httplib::Request &req, httplib::Response &res) { summarize_index(req, res); });
    server->Post("/export_bundle", [](const httplib::Request &req, httplib::Response &res) { export_bundle(req, res); });
    server->Post("/prune_snapshot", [](const httplib::Request &req, httplib::Response &res) { prune_snapshot(req, res); });
    server->Post("/publish_roster", [](const httplib::Request &req, httplib::Response &res) { publish_roster(req, res); });
    server->Post("/load_flag", [](const httplib::Request &req, httplib::Response &res) { load_flag(req, res); });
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
