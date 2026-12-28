#include <cstdlib>
#include "httplib.h"

void plan_reorder(const httplib::Request &, httplib::Response &);
void prune_policy(const httplib::Request &, httplib::Response &);
void archive_checkpoint(const httplib::Request &, httplib::Response &);
void compact_profile(const httplib::Request &, httplib::Response &);
void build_supplier(const httplib::Request &, httplib::Response &);
void collect_config(const httplib::Request &, httplib::Response &);
void reconcile_checkpoint(const httplib::Request &, httplib::Response &);
void archive_report(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/plan_reorder", &plan_reorder);
    svr.Post("/prune_policy", &prune_policy);
    svr.Post("/archive_checkpoint", &archive_checkpoint);
    svr.Post("/compact_profile", &compact_profile);
    svr.Post("/build_supplier", &build_supplier);
    svr.Post("/collect_config", &collect_config);
    svr.Post("/reconcile_checkpoint", &reconcile_checkpoint);
    svr.Post("/archive_report", &archive_report);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
