#include <cstdlib>
#include "httplib.h"

void dispatch_carrier(const httplib::Request &, httplib::Response &);
void reconcile_snapshot(const httplib::Request &, httplib::Response &);
void format_snapshot(const httplib::Request &, httplib::Response &);
void resolve_index(const httplib::Request &, httplib::Response &);
void rotate_receipt(const httplib::Request &, httplib::Response &);
void prune_manifest(const httplib::Request &, httplib::Response &);
void verify_record(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/dispatch_carrier", &dispatch_carrier);
    svr.Post("/reconcile_snapshot", &reconcile_snapshot);
    svr.Post("/format_snapshot", &format_snapshot);
    svr.Post("/resolve_index", &resolve_index);
    svr.Post("/rotate_receipt", &rotate_receipt);
    svr.Post("/prune_manifest", &prune_manifest);
    svr.Post("/verify_record", &verify_record);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
