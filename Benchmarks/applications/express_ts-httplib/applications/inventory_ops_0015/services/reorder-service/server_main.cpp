#include <cstdlib>
#include "httplib.h"

void plan_reorder(const httplib::Request &, httplib::Response &);
void rotate_header(const httplib::Request &, httplib::Response &);
void publish_checkpoint(const httplib::Request &, httplib::Response &);
void audit_allocation(const httplib::Request &, httplib::Response &);
void rotate_summary(const httplib::Request &, httplib::Response &);
void verify_threshold(const httplib::Request &, httplib::Response &);
void collect_receipt(const httplib::Request &, httplib::Response &);
void rotate_report(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/plan_reorder", [](const httplib::Request &req, httplib::Response &res) { plan_reorder(req, res); });
    server->Post("/rotate_header", [](const httplib::Request &req, httplib::Response &res) { rotate_header(req, res); });
    server->Post("/publish_checkpoint", [](const httplib::Request &req, httplib::Response &res) { publish_checkpoint(req, res); });
    server->Post("/audit_allocation", [](const httplib::Request &req, httplib::Response &res) { audit_allocation(req, res); });
    server->Post("/rotate_summary", [](const httplib::Request &req, httplib::Response &res) { rotate_summary(req, res); });
    server->Post("/verify_threshold", [](const httplib::Request &req, httplib::Response &res) { verify_threshold(req, res); });
    server->Post("/collect_receipt", [](const httplib::Request &req, httplib::Response &res) { collect_receipt(req, res); });
    server->Post("/rotate_report", [](const httplib::Request &req, httplib::Response &res) { rotate_report(req, res); });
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
