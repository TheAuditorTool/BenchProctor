#include <cstdlib>
#include "httplib.h"

void send_dunning_notice(const httplib::Request &, httplib::Response &);
void build_charge(const httplib::Request &, httplib::Response &);
void annotate_roster(const httplib::Request &, httplib::Response &);
void annotate_report(const httplib::Request &, httplib::Response &);
void fetch_window(const httplib::Request &, httplib::Response &);
void rotate_header(const httplib::Request &, httplib::Response &);
void annotate_digest(const httplib::Request &, httplib::Response &);
void rotate_roster(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/send_dunning_notice", &send_dunning_notice);
    svr.Post("/build_charge", &build_charge);
    svr.Post("/annotate_roster", &annotate_roster);
    svr.Post("/annotate_report", &annotate_report);
    svr.Post("/fetch_window", &fetch_window);
    svr.Post("/rotate_header", &rotate_header);
    svr.Post("/annotate_digest", &annotate_digest);
    svr.Post("/rotate_roster", &rotate_roster);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
