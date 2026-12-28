#include <cstdlib>
#include "httplib.h"

void invoke_connector(const httplib::Request &, httplib::Response &);
void collect_snapshot(const httplib::Request &, httplib::Response &);
void load_header(const httplib::Request &, httplib::Response &);
void rotate_threshold(const httplib::Request &, httplib::Response &);
void verify_window(const httplib::Request &, httplib::Response &);
void reconcile_schedule(const httplib::Request &, httplib::Response &);
void annotate_policy(const httplib::Request &, httplib::Response &);
void merge_profile(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/invoke_connector", &invoke_connector);
    svr.Post("/collect_snapshot", &collect_snapshot);
    svr.Post("/load_header", &load_header);
    svr.Post("/rotate_threshold", &rotate_threshold);
    svr.Post("/verify_window", &verify_window);
    svr.Post("/reconcile_schedule", &reconcile_schedule);
    svr.Post("/annotate_policy", &annotate_policy);
    svr.Post("/merge_profile", &merge_profile);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
