#include <cstdlib>
#include "httplib.h"

void accept_webhook(const httplib::Request &, httplib::Response &);
void render_mapping(const httplib::Request &, httplib::Response &);
void audit_window(const httplib::Request &, httplib::Response &);
void annotate_schedule(const httplib::Request &, httplib::Response &);
void collect_mapping(const httplib::Request &, httplib::Response &);
void fetch_bundle(const httplib::Request &, httplib::Response &);
void enrich_receipt(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/accept_webhook", &accept_webhook);
    svr.Post("/render_mapping", &render_mapping);
    svr.Post("/audit_window", &audit_window);
    svr.Post("/annotate_schedule", &annotate_schedule);
    svr.Post("/collect_mapping", &collect_mapping);
    svr.Post("/fetch_bundle", &fetch_bundle);
    svr.Post("/enrich_receipt", &enrich_receipt);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
