#include <cstdlib>
#include "httplib.h"

void register_partner(const httplib::Request &, httplib::Response &);
void reconcile_window(const httplib::Request &, httplib::Response &);
void format_ledger(const httplib::Request &, httplib::Response &);
void compact_receipt(const httplib::Request &, httplib::Response &);
void export_ledger(const httplib::Request &, httplib::Response &);
void prune_mapping(const httplib::Request &, httplib::Response &);
void rotate_mapping(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/register_partner", &register_partner);
    svr.Post("/reconcile_window", &reconcile_window);
    svr.Post("/format_ledger", &format_ledger);
    svr.Post("/compact_receipt", &compact_receipt);
    svr.Post("/export_ledger", &export_ledger);
    svr.Post("/prune_mapping", &prune_mapping);
    svr.Post("/rotate_mapping", &rotate_mapping);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
