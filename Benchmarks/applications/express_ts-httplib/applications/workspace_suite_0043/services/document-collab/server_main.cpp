#include <cstdlib>
#include "httplib.h"

void edit_document(const httplib::Request &, httplib::Response &);
void verify_window(const httplib::Request &, httplib::Response &);
void reconcile_ledger(const httplib::Request &, httplib::Response &);
void prune_summary(const httplib::Request &, httplib::Response &);
void build_manifest(const httplib::Request &, httplib::Response &);
void collect_record(const httplib::Request &, httplib::Response &);
void normalize_report(const httplib::Request &, httplib::Response &);
void normalize_ledger(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/edit_document", &edit_document);
    svr.Post("/verify_window", &verify_window);
    svr.Post("/reconcile_ledger", &reconcile_ledger);
    svr.Post("/prune_summary", &prune_summary);
    svr.Post("/build_manifest", &build_manifest);
    svr.Post("/collect_record", &collect_record);
    svr.Post("/normalize_report", &normalize_report);
    svr.Post("/normalize_ledger", &normalize_ledger);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
