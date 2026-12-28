#include <cstdlib>
#include "httplib.h"

void submit_invoice(const httplib::Request &, httplib::Response &);
void format_record(const httplib::Request &, httplib::Response &);
void validate_report(const httplib::Request &, httplib::Response &);
void normalize_receipt(const httplib::Request &, httplib::Response &);
void archive_schedule(const httplib::Request &, httplib::Response &);
void verify_receipt(const httplib::Request &, httplib::Response &);
void prune_profile(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/submit_invoice", [](const httplib::Request &req, httplib::Response &res) { submit_invoice(req, res); });
    server->Post("/format_record", [](const httplib::Request &req, httplib::Response &res) { format_record(req, res); });
    server->Post("/validate_report", [](const httplib::Request &req, httplib::Response &res) { validate_report(req, res); });
    server->Post("/normalize_receipt", [](const httplib::Request &req, httplib::Response &res) { normalize_receipt(req, res); });
    server->Post("/archive_schedule", [](const httplib::Request &req, httplib::Response &res) { archive_schedule(req, res); });
    server->Post("/verify_receipt", [](const httplib::Request &req, httplib::Response &res) { verify_receipt(req, res); });
    server->Post("/prune_profile", [](const httplib::Request &req, httplib::Response &res) { prune_profile(req, res); });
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
