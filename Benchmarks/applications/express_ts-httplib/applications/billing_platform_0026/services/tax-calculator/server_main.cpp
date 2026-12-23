#include <cstdlib>
#include "httplib.h"

void compute_tax(const httplib::Request &, httplib::Response &);
void summarize_batch(const httplib::Request &, httplib::Response &);
void annotate_batch(const httplib::Request &, httplib::Response &);
void compact_index(const httplib::Request &, httplib::Response &);
void resolve_config(const httplib::Request &, httplib::Response &);
void audit_receipt(const httplib::Request &, httplib::Response &);
void compact_threshold(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/compute_tax", &compute_tax);
    svr.Post("/summarize_batch", &summarize_batch);
    svr.Post("/annotate_batch", &annotate_batch);
    svr.Post("/compact_index", &compact_index);
    svr.Post("/resolve_config", &resolve_config);
    svr.Post("/audit_receipt", &audit_receipt);
    svr.Post("/compact_threshold", &compact_threshold);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
