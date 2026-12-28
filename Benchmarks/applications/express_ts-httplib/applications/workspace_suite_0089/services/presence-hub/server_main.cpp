#include <cstdlib>
#include "httplib.h"

void track_presence(const httplib::Request &, httplib::Response &);
void rotate_document(const httplib::Request &, httplib::Response &);
void summarize_report(const httplib::Request &, httplib::Response &);
void publish_ledger(const httplib::Request &, httplib::Response &);
void verify_schedule(const httplib::Request &, httplib::Response &);
void load_schedule(const httplib::Request &, httplib::Response &);
void collect_document(const httplib::Request &, httplib::Response &);
void verify_window(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/track_presence", [](const httplib::Request &req, httplib::Response &res) { track_presence(req, res); });
    server->Post("/rotate_document", [](const httplib::Request &req, httplib::Response &res) { rotate_document(req, res); });
    server->Post("/summarize_report", [](const httplib::Request &req, httplib::Response &res) { summarize_report(req, res); });
    server->Post("/publish_ledger", [](const httplib::Request &req, httplib::Response &res) { publish_ledger(req, res); });
    server->Post("/verify_schedule", [](const httplib::Request &req, httplib::Response &res) { verify_schedule(req, res); });
    server->Post("/load_schedule", [](const httplib::Request &req, httplib::Response &res) { load_schedule(req, res); });
    server->Post("/collect_document", [](const httplib::Request &req, httplib::Response &res) { collect_document(req, res); });
    server->Post("/verify_window", [](const httplib::Request &req, httplib::Response &res) { verify_window(req, res); });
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
