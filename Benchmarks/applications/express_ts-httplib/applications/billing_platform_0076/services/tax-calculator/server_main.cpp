#include <cstdlib>
#include "httplib.h"

void compute_tax(const httplib::Request &, httplib::Response &);
void load_config(const httplib::Request &, httplib::Response &);
void compact_digest(const httplib::Request &, httplib::Response &);
void summarize_receipt(const httplib::Request &, httplib::Response &);
void render_batch(const httplib::Request &, httplib::Response &);
void audit_ledger(const httplib::Request &, httplib::Response &);
void reconcile_statement(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/compute_tax", &compute_tax);
    svr.Post("/load_config", &load_config);
    svr.Post("/compact_digest", &compact_digest);
    svr.Post("/summarize_receipt", &summarize_receipt);
    svr.Post("/render_batch", &render_batch);
    svr.Post("/audit_ledger", &audit_ledger);
    svr.Post("/reconcile_statement", &reconcile_statement);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
