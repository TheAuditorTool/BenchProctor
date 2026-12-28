#include <cstdlib>
#include "httplib.h"

void authorize_payment(const httplib::Request &, httplib::Response &);
void annotate_schedule(const httplib::Request &, httplib::Response &);
void render_summary(const httplib::Request &, httplib::Response &);
void collect_threshold(const httplib::Request &, httplib::Response &);
void build_batch(const httplib::Request &, httplib::Response &);
void resolve_manifest(const httplib::Request &, httplib::Response &);
void collect_checkpoint(const httplib::Request &, httplib::Response &);
void render_roster(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/authorize_payment", &authorize_payment);
    svr.Post("/annotate_schedule", &annotate_schedule);
    svr.Post("/render_summary", &render_summary);
    svr.Post("/collect_threshold", &collect_threshold);
    svr.Post("/build_batch", &build_batch);
    svr.Post("/resolve_manifest/(.+)", &resolve_manifest);
    svr.Post("/collect_checkpoint", &collect_checkpoint);
    svr.Post("/render_roster", &render_roster);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
