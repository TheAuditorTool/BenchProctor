#include <cstdlib>
#include "httplib.h"

void post_ledger_entry(const httplib::Request &, httplib::Response &);
void annotate_roster(const httplib::Request &, httplib::Response &);
void normalize_roster(const httplib::Request &, httplib::Response &);
void build_header(const httplib::Request &, httplib::Response &);
void enrich_dunning(const httplib::Request &, httplib::Response &);
void reconcile_manifest(const httplib::Request &, httplib::Response &);
void validate_report(const httplib::Request &, httplib::Response &);
void validate_policy(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/post_ledger_entry", &post_ledger_entry);
    svr.Post("/annotate_roster", &annotate_roster);
    svr.Post("/normalize_roster", &normalize_roster);
    svr.Post("/build_header", &build_header);
    svr.Post("/enrich_dunning", &enrich_dunning);
    svr.Post("/reconcile_manifest", &reconcile_manifest);
    svr.Post("/validate_report", &validate_report);
    svr.Post("/validate_policy", &validate_policy);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
