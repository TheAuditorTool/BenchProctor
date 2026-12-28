#include <cstdlib>
#include "httplib.h"

void credit_wallet(const httplib::Request &, httplib::Response &);
void merge_threshold(const httplib::Request &, httplib::Response &);
void annotate_report(const httplib::Request &, httplib::Response &);
void prune_index(const httplib::Request &, httplib::Response &);
void collect_ledger(const httplib::Request &, httplib::Response &);
void export_wallet(const httplib::Request &, httplib::Response &);
void enrich_record(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/credit_wallet", &credit_wallet);
    svr.Post("/merge_threshold", &merge_threshold);
    svr.Post("/annotate_report", &annotate_report);
    svr.Post("/prune_index", &prune_index);
    svr.Post("/collect_ledger", &collect_ledger);
    svr.Post("/export_wallet", &export_wallet);
    svr.Post("/enrich_record", &enrich_record);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
