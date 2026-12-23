#include <cstdlib>
#include "httplib.h"

void sync_warehouse(const httplib::Request &, httplib::Response &);
void annotate_stock(const httplib::Request &, httplib::Response &);
void archive_checkpoint(const httplib::Request &, httplib::Response &);
void format_supplier(const httplib::Request &, httplib::Response &);
void verify_snapshot(const httplib::Request &, httplib::Response &);
void rotate_config(const httplib::Request &, httplib::Response &);
void normalize_receipt(const httplib::Request &, httplib::Response &);
void publish_allocation(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/sync_warehouse", &sync_warehouse);
    svr.Post("/annotate_stock", &annotate_stock);
    svr.Post("/archive_checkpoint", &archive_checkpoint);
    svr.Post("/format_supplier", &format_supplier);
    svr.Post("/verify_snapshot", &verify_snapshot);
    svr.Post("/rotate_config", &rotate_config);
    svr.Post("/normalize_receipt", &normalize_receipt);
    svr.Post("/publish_allocation/(.+)", &publish_allocation);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
