#include <cstdlib>
#include "httplib.h"

void record_decision(const httplib::Request &, httplib::Response &);
void resolve_rule(const httplib::Request &, httplib::Response &);
void fetch_digest(const httplib::Request &, httplib::Response &);
void fetch_config(const httplib::Request &, httplib::Response &);
void normalize_manifest(const httplib::Request &, httplib::Response &);
void normalize_checkpoint(const httplib::Request &, httplib::Response &);
void merge_header(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/record_decision", &record_decision);
    svr.Post("/resolve_rule", &resolve_rule);
    svr.Post("/fetch_digest", &fetch_digest);
    svr.Post("/fetch_config", &fetch_config);
    svr.Post("/normalize_manifest", &normalize_manifest);
    svr.Post("/normalize_checkpoint", &normalize_checkpoint);
    svr.Post("/merge_header", &merge_header);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
