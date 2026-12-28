#include <cstdlib>
#include "httplib.h"

void append_audit(const httplib::Request &, httplib::Response &);
void prune_summary(const httplib::Request &, httplib::Response &);
void normalize_quota(const httplib::Request &, httplib::Response &);
void fetch_checkpoint(const httplib::Request &, httplib::Response &);
void merge_flag(const httplib::Request &, httplib::Response &);
void enrich_schedule(const httplib::Request &, httplib::Response &);
void merge_receipt(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/append_audit", &append_audit);
    svr.Post("/prune_summary", &prune_summary);
    svr.Post("/normalize_quota", &normalize_quota);
    svr.Post("/fetch_checkpoint", &fetch_checkpoint);
    svr.Post("/merge_flag", &merge_flag);
    svr.Post("/enrich_schedule", &enrich_schedule);
    svr.Post("/merge_receipt", &merge_receipt);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
