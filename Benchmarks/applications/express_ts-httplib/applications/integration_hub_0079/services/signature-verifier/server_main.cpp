#include <cstdlib>
#include "httplib.h"

void verify_signature(const httplib::Request &, httplib::Response &);
void compact_header(const httplib::Request &, httplib::Response &);
void reconcile_mapping(const httplib::Request &, httplib::Response &);
void prune_digest(const httplib::Request &, httplib::Response &);
void merge_partner(const httplib::Request &, httplib::Response &);
void merge_index(const httplib::Request &, httplib::Response &);
void audit_window(const httplib::Request &, httplib::Response &);
void compact_record(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/verify_signature", &verify_signature);
    svr.Post("/compact_header", &compact_header);
    svr.Post("/reconcile_mapping/(.+)", &reconcile_mapping);
    svr.Post("/prune_digest", &prune_digest);
    svr.Post("/merge_partner", &merge_partner);
    svr.Post("/merge_index", &merge_index);
    svr.Post("/audit_window", &audit_window);
    svr.Post("/compact_record", &compact_record);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
