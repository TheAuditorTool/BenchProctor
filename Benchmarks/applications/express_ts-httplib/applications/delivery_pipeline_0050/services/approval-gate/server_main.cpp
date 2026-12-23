#include <cstdlib>
#include "httplib.h"

void request_approval(const httplib::Request &, httplib::Response &);
void resolve_index(const httplib::Request &, httplib::Response &);
void annotate_artifact(const httplib::Request &, httplib::Response &);
void publish_index(const httplib::Request &, httplib::Response &);
void annotate_index(const httplib::Request &, httplib::Response &);
void verify_report(const httplib::Request &, httplib::Response &);
void verify_index(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/request_approval", &request_approval);
    svr.Post("/resolve_index", &resolve_index);
    svr.Post("/annotate_artifact", &annotate_artifact);
    svr.Post("/publish_index", &publish_index);
    svr.Post("/annotate_index", &annotate_index);
    svr.Post("/verify_report", &verify_report);
    svr.Post("/verify_index", &verify_index);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
