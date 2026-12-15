#include <cstdlib>
#include "httplib.h"

void queue_retry(const httplib::Request &, httplib::Response &);
void collect_window(const httplib::Request &, httplib::Response &);
void fetch_snapshot(const httplib::Request &, httplib::Response &);
void enrich_config(const httplib::Request &, httplib::Response &);
void resolve_profile(const httplib::Request &, httplib::Response &);
void prune_connector(const httplib::Request &, httplib::Response &);
void load_report(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/queue_retry", &queue_retry);
    svr.Post("/collect_window", &collect_window);
    svr.Post("/fetch_snapshot", &fetch_snapshot);
    svr.Post("/enrich_config", &enrich_config);
    svr.Post("/resolve_profile", &resolve_profile);
    svr.Post("/prune_connector", &prune_connector);
    svr.Post("/load_report", &load_report);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
