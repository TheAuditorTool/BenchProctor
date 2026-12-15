#include <cstdlib>
#include "httplib.h"

void run_reconciliation(const httplib::Request &, httplib::Response &);
void audit_digest(const httplib::Request &, httplib::Response &);
void verify_summary(const httplib::Request &, httplib::Response &);
void export_receipt(const httplib::Request &, httplib::Response &);
void fetch_batch(const httplib::Request &, httplib::Response &);
void publish_receipt(const httplib::Request &, httplib::Response &);
void fetch_mandate(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/run_reconciliation", &run_reconciliation);
    svr.Post("/audit_digest", &audit_digest);
    svr.Post("/verify_summary", &verify_summary);
    svr.Post("/export_receipt", &export_receipt);
    svr.Post("/fetch_batch", &fetch_batch);
    svr.Post("/publish_receipt", &publish_receipt);
    svr.Post("/fetch_mandate", &fetch_mandate);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
