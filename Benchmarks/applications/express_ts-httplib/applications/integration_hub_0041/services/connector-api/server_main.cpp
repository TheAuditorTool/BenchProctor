#include <cstdlib>
#include "httplib.h"

void invoke_connector(const httplib::Request &, httplib::Response &);
void load_profile(const httplib::Request &, httplib::Response &);
void resolve_mapping(const httplib::Request &, httplib::Response &);
void summarize_manifest(const httplib::Request &, httplib::Response &);
void render_checkpoint(const httplib::Request &, httplib::Response &);
void validate_policy(const httplib::Request &, httplib::Response &);
void build_schedule(const httplib::Request &, httplib::Response &);
void rotate_summary(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/invoke_connector", &invoke_connector);
    svr.Post("/load_profile", &load_profile);
    svr.Post("/resolve_mapping", &resolve_mapping);
    svr.Post("/summarize_manifest", &summarize_manifest);
    svr.Post("/render_checkpoint", &render_checkpoint);
    svr.Post("/validate_policy", &validate_policy);
    svr.Post("/build_schedule", &build_schedule);
    svr.Post("/rotate_summary", &rotate_summary);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
