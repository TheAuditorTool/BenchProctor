#include <cstdlib>
#include "httplib.h"

void promote_canary(const httplib::Request &, httplib::Response &);
void collect_summary(const httplib::Request &, httplib::Response &);
void format_approval(const httplib::Request &, httplib::Response &);
void enrich_policy(const httplib::Request &, httplib::Response &);
void annotate_window(const httplib::Request &, httplib::Response &);
void publish_release(const httplib::Request &, httplib::Response &);
void verify_approval(const httplib::Request &, httplib::Response &);
void publish_bundle(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/promote_canary", &promote_canary);
    svr.Post("/collect_summary", &collect_summary);
    svr.Post("/format_approval", &format_approval);
    svr.Post("/enrich_policy", &enrich_policy);
    svr.Post("/annotate_window", &annotate_window);
    svr.Post("/publish_release", &publish_release);
    svr.Post("/verify_approval", &verify_approval);
    svr.Post("/publish_bundle", &publish_bundle);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
