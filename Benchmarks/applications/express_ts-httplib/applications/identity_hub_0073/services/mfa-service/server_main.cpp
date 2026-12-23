#include <cstdlib>
#include "httplib.h"

void verify_mfa(const httplib::Request &, httplib::Response &);
void load_profile(const httplib::Request &, httplib::Response &);
void render_device(const httplib::Request &, httplib::Response &);
void audit_manifest(const httplib::Request &, httplib::Response &);
void fetch_batch(const httplib::Request &, httplib::Response &);
void build_report(const httplib::Request &, httplib::Response &);
void validate_profile(const httplib::Request &, httplib::Response &);
void merge_schedule(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/verify_mfa", &verify_mfa);
    svr.Post("/load_profile", &load_profile);
    svr.Post("/render_device", &render_device);
    svr.Post("/audit_manifest", &audit_manifest);
    svr.Post("/fetch_batch", &fetch_batch);
    svr.Post("/build_report", &build_report);
    svr.Post("/validate_profile", &validate_profile);
    svr.Post("/merge_schedule", &merge_schedule);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
