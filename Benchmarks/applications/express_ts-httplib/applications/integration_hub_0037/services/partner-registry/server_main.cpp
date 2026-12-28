#include <cstdlib>
#include "httplib.h"

void register_partner(const httplib::Request &, httplib::Response &);
void collect_window(const httplib::Request &, httplib::Response &);
void enrich_bundle(const httplib::Request &, httplib::Response &);
void export_partner(const httplib::Request &, httplib::Response &);
void render_record(const httplib::Request &, httplib::Response &);
void format_profile(const httplib::Request &, httplib::Response &);
void resolve_webhook(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/register_partner", &register_partner);
    svr.Post("/collect_window", &collect_window);
    svr.Post("/enrich_bundle", &enrich_bundle);
    svr.Post("/export_partner", &export_partner);
    svr.Post("/render_record", &render_record);
    svr.Post("/format_profile", &format_profile);
    svr.Post("/resolve_webhook", &resolve_webhook);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
