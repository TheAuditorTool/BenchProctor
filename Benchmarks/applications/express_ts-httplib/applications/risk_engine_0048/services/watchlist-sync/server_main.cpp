#include <cstdlib>
#include "httplib.h"

void sync_watchlist(const httplib::Request &, httplib::Response &);
void annotate_bundle(const httplib::Request &, httplib::Response &);
void compact_ledger(const httplib::Request &, httplib::Response &);
void rotate_record(const httplib::Request &, httplib::Response &);
void annotate_ledger(const httplib::Request &, httplib::Response &);
void normalize_batch(const httplib::Request &, httplib::Response &);
void compact_bundle(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/sync_watchlist", &sync_watchlist);
    svr.Post("/annotate_bundle", &annotate_bundle);
    svr.Post("/compact_ledger", &compact_ledger);
    svr.Post("/rotate_record", &rotate_record);
    svr.Post("/annotate_ledger", &annotate_ledger);
    svr.Post("/normalize_batch", &normalize_batch);
    svr.Post("/compact_bundle", &compact_bundle);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
