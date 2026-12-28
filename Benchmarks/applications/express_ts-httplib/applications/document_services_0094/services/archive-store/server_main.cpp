#include <cstdlib>
#include "httplib.h"

void store_archive(const httplib::Request &, httplib::Response &);
void validate_index(const httplib::Request &, httplib::Response &);
void prune_batch(const httplib::Request &, httplib::Response &);
void rotate_signature(const httplib::Request &, httplib::Response &);
void reconcile_summary(const httplib::Request &, httplib::Response &);
void verify_signature(const httplib::Request &, httplib::Response &);
void reconcile_signature(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/store_archive", &store_archive);
    svr.Post("/validate_index", &validate_index);
    svr.Post("/prune_batch", &prune_batch);
    svr.Post("/rotate_signature", &rotate_signature);
    svr.Post("/reconcile_summary", &reconcile_summary);
    svr.Post("/verify_signature", &verify_signature);
    svr.Post("/reconcile_signature", &reconcile_signature);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
