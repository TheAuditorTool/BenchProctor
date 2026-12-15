#include <cstdlib>
#include "httplib.h"

void push_syndication(const httplib::Request &, httplib::Response &);
void reconcile_manifest(const httplib::Request &, httplib::Response &);
void collect_bundle(const httplib::Request &, httplib::Response &);
void collect_threshold(const httplib::Request &, httplib::Response &);
void build_revision(const httplib::Request &, httplib::Response &);
void enrich_config(const httplib::Request &, httplib::Response &);
void merge_record(const httplib::Request &, httplib::Response &);
void fetch_policy(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/push_syndication", &push_syndication);
    svr.Post("/reconcile_manifest", &reconcile_manifest);
    svr.Post("/collect_bundle", &collect_bundle);
    svr.Post("/collect_threshold", &collect_threshold);
    svr.Post("/build_revision", &build_revision);
    svr.Post("/enrich_config", &enrich_config);
    svr.Post("/merge_record", &merge_record);
    svr.Post("/fetch_policy", &fetch_policy);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
