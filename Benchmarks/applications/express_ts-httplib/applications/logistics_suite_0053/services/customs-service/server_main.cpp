#include <cstdlib>
#include "httplib.h"

void declare_customs(const httplib::Request &, httplib::Response &);
void compact_carrier(const httplib::Request &, httplib::Response &);
void rotate_bundle(const httplib::Request &, httplib::Response &);
void format_manifest(const httplib::Request &, httplib::Response &);
void archive_bundle(const httplib::Request &, httplib::Response &);
void summarize_header(const httplib::Request &, httplib::Response &);
void reconcile_schedule(const httplib::Request &, httplib::Response &);
void audit_config(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/declare_customs", &declare_customs);
    svr.Post("/compact_carrier", &compact_carrier);
    svr.Post("/rotate_bundle", &rotate_bundle);
    svr.Post("/format_manifest", &format_manifest);
    svr.Post("/archive_bundle", &archive_bundle);
    svr.Post("/summarize_header", &summarize_header);
    svr.Post("/reconcile_schedule", &reconcile_schedule);
    svr.Post("/audit_config", &audit_config);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
