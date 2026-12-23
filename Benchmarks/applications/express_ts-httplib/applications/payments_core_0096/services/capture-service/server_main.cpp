#include <cstdlib>
#include "httplib.h"

void settle_capture(const httplib::Request &, httplib::Response &);
void compact_digest(const httplib::Request &, httplib::Response &);
void audit_schedule(const httplib::Request &, httplib::Response &);
void build_header(const httplib::Request &, httplib::Response &);
void reconcile_batch(const httplib::Request &, httplib::Response &);
void normalize_digest(const httplib::Request &, httplib::Response &);
void load_checkpoint(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/settle_capture", &settle_capture);
    svr.Post("/compact_digest", &compact_digest);
    svr.Post("/audit_schedule", &audit_schedule);
    svr.Post("/build_header", &build_header);
    svr.Post("/reconcile_batch", &reconcile_batch);
    svr.Post("/normalize_digest", &normalize_digest);
    svr.Post("/load_checkpoint", &load_checkpoint);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
