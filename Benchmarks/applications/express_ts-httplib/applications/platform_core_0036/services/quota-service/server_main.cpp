#include <cstdlib>
#include "httplib.h"

void enforce_quota(const httplib::Request &, httplib::Response &);
void reconcile_checkpoint(const httplib::Request &, httplib::Response &);
void resolve_checkpoint(const httplib::Request &, httplib::Response &);
void validate_profile(const httplib::Request &, httplib::Response &);
void enrich_header(const httplib::Request &, httplib::Response &);
void compact_manifest(const httplib::Request &, httplib::Response &);
void normalize_receipt(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/enforce_quota", &enforce_quota);
    svr.Post("/reconcile_checkpoint", &reconcile_checkpoint);
    svr.Post("/resolve_checkpoint", &resolve_checkpoint);
    svr.Post("/validate_profile", &validate_profile);
    svr.Post("/enrich_header", &enrich_header);
    svr.Post("/compact_manifest", &compact_manifest);
    svr.Post("/normalize_receipt", &normalize_receipt);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
