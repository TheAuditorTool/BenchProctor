#include <cstdlib>
#include "httplib.h"

void register_mandate(const httplib::Request &, httplib::Response &);
void build_payout(const httplib::Request &, httplib::Response &);
void build_wallet(const httplib::Request &, httplib::Response &);
void summarize_receipt(const httplib::Request &, httplib::Response &);
void prune_bundle(const httplib::Request &, httplib::Response &);
void audit_schedule(const httplib::Request &, httplib::Response &);
void enrich_summary(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/register_mandate", &register_mandate);
    svr.Post("/build_payout", &build_payout);
    svr.Post("/build_wallet", &build_wallet);
    svr.Post("/summarize_receipt", &summarize_receipt);
    svr.Post("/prune_bundle", &prune_bundle);
    svr.Post("/audit_schedule", &audit_schedule);
    svr.Post("/enrich_summary", &enrich_summary);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
