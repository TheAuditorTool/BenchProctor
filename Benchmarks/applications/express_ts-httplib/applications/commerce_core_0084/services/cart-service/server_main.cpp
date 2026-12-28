#include <cstdlib>
#include "httplib.h"

void update_cart(const httplib::Request &, httplib::Response &);
void build_threshold(const httplib::Request &, httplib::Response &);
void compact_policy(const httplib::Request &, httplib::Response &);
void export_promotion(const httplib::Request &, httplib::Response &);
void export_config(const httplib::Request &, httplib::Response &);
void annotate_digest(const httplib::Request &, httplib::Response &);
void prune_report(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/update_cart", &update_cart);
    svr.Post("/build_threshold", &build_threshold);
    svr.Post("/compact_policy", &compact_policy);
    svr.Post("/export_promotion", &export_promotion);
    svr.Post("/export_config", &export_config);
    svr.Post("/annotate_digest", &annotate_digest);
    svr.Post("/prune_report", &prune_report);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
