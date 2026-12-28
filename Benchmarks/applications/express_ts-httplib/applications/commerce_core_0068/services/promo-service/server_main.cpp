#include <cstdlib>
#include "httplib.h"

void apply_promo(const httplib::Request &, httplib::Response &);
void prune_checkpoint(const httplib::Request &, httplib::Response &);
void reconcile_schedule(const httplib::Request &, httplib::Response &);
void build_summary(const httplib::Request &, httplib::Response &);
void annotate_cart(const httplib::Request &, httplib::Response &);
void fetch_checkpoint(const httplib::Request &, httplib::Response &);
void verify_batch(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/apply_promo", &apply_promo);
    svr.Post("/prune_checkpoint", &prune_checkpoint);
    svr.Post("/reconcile_schedule", &reconcile_schedule);
    svr.Post("/build_summary", &build_summary);
    svr.Post("/annotate_cart", &annotate_cart);
    svr.Post("/fetch_checkpoint", &fetch_checkpoint);
    svr.Post("/verify_batch", &verify_batch);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
