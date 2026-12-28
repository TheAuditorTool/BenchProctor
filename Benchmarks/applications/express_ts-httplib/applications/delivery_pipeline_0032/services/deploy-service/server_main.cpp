#include <cstdlib>
#include "httplib.h"

void run_deploy(const httplib::Request &, httplib::Response &);
void audit_config(const httplib::Request &, httplib::Response &);
void reconcile_artifact(const httplib::Request &, httplib::Response &);
void enrich_roster(const httplib::Request &, httplib::Response &);
void publish_roster(const httplib::Request &, httplib::Response &);
void export_summary(const httplib::Request &, httplib::Response &);
void validate_threshold(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/run_deploy", &run_deploy);
    svr.Post("/audit_config", &audit_config);
    svr.Post("/reconcile_artifact", &reconcile_artifact);
    svr.Post("/enrich_roster", &enrich_roster);
    svr.Post("/publish_roster", &publish_roster);
    svr.Post("/export_summary", &export_summary);
    svr.Post("/validate_threshold", &validate_threshold);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
