#include <cstdlib>
#include "httplib.h"

void dispatch_delivery(const httplib::Request &, httplib::Response &);
void audit_digest(const httplib::Request &, httplib::Response &);
void compact_profile(const httplib::Request &, httplib::Response &);
void compact_record(const httplib::Request &, httplib::Response &);
void annotate_message(const httplib::Request &, httplib::Response &);
void render_record(const httplib::Request &, httplib::Response &);
void compact_summary(const httplib::Request &, httplib::Response &);
void archive_schedule(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/dispatch_delivery", &dispatch_delivery);
    svr.Post("/audit_digest", &audit_digest);
    svr.Post("/compact_profile/(.+)", &compact_profile);
    svr.Post("/compact_record", &compact_record);
    svr.Post("/annotate_message", &annotate_message);
    svr.Post("/render_record", &render_record);
    svr.Post("/compact_summary", &compact_summary);
    svr.Post("/archive_schedule", &archive_schedule);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
