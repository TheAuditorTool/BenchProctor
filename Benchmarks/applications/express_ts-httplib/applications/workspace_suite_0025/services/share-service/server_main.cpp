#include <cstdlib>
#include "httplib.h"

void grant_share(const httplib::Request &, httplib::Response &);
void publish_ledger(const httplib::Request &, httplib::Response &);
void load_comment(const httplib::Request &, httplib::Response &);
void validate_window(const httplib::Request &, httplib::Response &);
void publish_window(const httplib::Request &, httplib::Response &);
void validate_snapshot(const httplib::Request &, httplib::Response &);
void annotate_ledger(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/grant_share", [](const httplib::Request &req, httplib::Response &res) { grant_share(req, res); });
    server->Post("/publish_ledger", [](const httplib::Request &req, httplib::Response &res) { publish_ledger(req, res); });
    server->Post("/load_comment", [](const httplib::Request &req, httplib::Response &res) { load_comment(req, res); });
    server->Post("/validate_window", [](const httplib::Request &req, httplib::Response &res) { validate_window(req, res); });
    server->Post("/publish_window", [](const httplib::Request &req, httplib::Response &res) { publish_window(req, res); });
    server->Post("/validate_snapshot", [](const httplib::Request &req, httplib::Response &res) { validate_snapshot(req, res); });
    server->Post("/annotate_ledger", [](const httplib::Request &req, httplib::Response &res) { annotate_ledger(req, res); });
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
