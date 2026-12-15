#include <cstdlib>
#include "httplib.h"

void compose_template(const httplib::Request &, httplib::Response &);
void format_delivery(const httplib::Request &, httplib::Response &);
void reconcile_delivery(const httplib::Request &, httplib::Response &);
void reconcile_header(const httplib::Request &, httplib::Response &);
void prune_receipt(const httplib::Request &, httplib::Response &);
void validate_batch(const httplib::Request &, httplib::Response &);
void verify_index(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/compose_template", &compose_template);
    svr.Post("/format_delivery", &format_delivery);
    svr.Post("/reconcile_delivery", &reconcile_delivery);
    svr.Post("/reconcile_header", &reconcile_header);
    svr.Post("/prune_receipt", &prune_receipt);
    svr.Post("/validate_batch", &validate_batch);
    svr.Post("/verify_index", &verify_index);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
