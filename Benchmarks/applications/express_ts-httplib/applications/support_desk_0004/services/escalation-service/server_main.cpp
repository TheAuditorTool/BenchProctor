#include <cstdlib>
#include "httplib.h"

void raise_escalation(const httplib::Request &, httplib::Response &);
void enrich_macro(const httplib::Request &, httplib::Response &);
void load_batch(const httplib::Request &, httplib::Response &);
void annotate_survey(const httplib::Request &, httplib::Response &);
void compact_escalation(const httplib::Request &, httplib::Response &);
void archive_receipt(const httplib::Request &, httplib::Response &);
void verify_summary(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/raise_escalation", [](const httplib::Request &req, httplib::Response &res) { raise_escalation(req, res); });
    server->Post("/enrich_macro", [](const httplib::Request &req, httplib::Response &res) { enrich_macro(req, res); });
    server->Post("/load_batch", [](const httplib::Request &req, httplib::Response &res) { load_batch(req, res); });
    server->Post("/annotate_survey/(.+)", [](const httplib::Request &req, httplib::Response &res) { annotate_survey(req, res); });
    server->Post("/compact_escalation", [](const httplib::Request &req, httplib::Response &res) { compact_escalation(req, res); });
    server->Post("/archive_receipt", [](const httplib::Request &req, httplib::Response &res) { archive_receipt(req, res); });
    server->Post("/verify_summary", [](const httplib::Request &req, httplib::Response &res) { verify_summary(req, res); });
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
