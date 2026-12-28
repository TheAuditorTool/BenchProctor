#include <cstdlib>
#include "httplib.h"

void open_case(const httplib::Request &, httplib::Response &);
void reconcile_case(const httplib::Request &, httplib::Response &);
void format_config(const httplib::Request &, httplib::Response &);
void fetch_config(const httplib::Request &, httplib::Response &);
void rotate_index(const httplib::Request &, httplib::Response &);
void prune_checkpoint(const httplib::Request &, httplib::Response &);
void publish_report(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/open_case", [](const httplib::Request &req, httplib::Response &res) { open_case(req, res); });
    server->Post("/reconcile_case", [](const httplib::Request &req, httplib::Response &res) { reconcile_case(req, res); });
    server->Post("/format_config", [](const httplib::Request &req, httplib::Response &res) { format_config(req, res); });
    server->Post("/fetch_config", [](const httplib::Request &req, httplib::Response &res) { fetch_config(req, res); });
    server->Post("/rotate_index", [](const httplib::Request &req, httplib::Response &res) { rotate_index(req, res); });
    server->Post("/prune_checkpoint/(.+)", [](const httplib::Request &req, httplib::Response &res) { prune_checkpoint(req, res); });
    server->Post("/publish_report", [](const httplib::Request &req, httplib::Response &res) { publish_report(req, res); });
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
