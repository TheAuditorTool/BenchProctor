#include <cstdlib>
#include "httplib.h"

void send_survey(const httplib::Request &, httplib::Response &);
void render_report(const httplib::Request &, httplib::Response &);
void collect_receipt(const httplib::Request &, httplib::Response &);
void render_summary(const httplib::Request &, httplib::Response &);
void compact_receipt(const httplib::Request &, httplib::Response &);
void enrich_manifest(const httplib::Request &, httplib::Response &);
void compact_batch(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/send_survey", &send_survey);
    svr.Post("/render_report", &render_report);
    svr.Post("/collect_receipt", &collect_receipt);
    svr.Post("/render_summary", &render_summary);
    svr.Post("/compact_receipt", &compact_receipt);
    svr.Post("/enrich_manifest", &enrich_manifest);
    svr.Post("/compact_batch", &compact_batch);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
