#include <cstdlib>
#include "httplib.h"

void capture_payment(const httplib::Request &, httplib::Response &);
void normalize_invoice(const httplib::Request &, httplib::Response &);
void validate_checkpoint(const httplib::Request &, httplib::Response &);
void prune_snapshot(const httplib::Request &, httplib::Response &);
void render_config(const httplib::Request &, httplib::Response &);
void export_dunning(const httplib::Request &, httplib::Response &);
void collect_bundle(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/capture_payment", &capture_payment);
    svr.Post("/normalize_invoice", &normalize_invoice);
    svr.Post("/validate_checkpoint", &validate_checkpoint);
    svr.Post("/prune_snapshot", &prune_snapshot);
    svr.Post("/render_config", &render_config);
    svr.Post("/export_dunning", &export_dunning);
    svr.Post("/collect_bundle", &collect_bundle);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
