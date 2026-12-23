#include <cstdlib>
#include "httplib.h"

void route_alert(const httplib::Request &, httplib::Response &);
void archive_config(const httplib::Request &, httplib::Response &);
void reconcile_batch(const httplib::Request &, httplib::Response &);
void normalize_window(const httplib::Request &, httplib::Response &);
void rotate_config(const httplib::Request &, httplib::Response &);
void archive_schedule(const httplib::Request &, httplib::Response &);
void validate_roster(const httplib::Request &, httplib::Response &);
void merge_policy(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/route_alert", &route_alert);
    svr.Post("/archive_config", &archive_config);
    svr.Post("/reconcile_batch", &reconcile_batch);
    svr.Post("/normalize_window", &normalize_window);
    svr.Post("/rotate_config", &rotate_config);
    svr.Post("/archive_schedule", &archive_schedule);
    svr.Post("/validate_roster", &validate_roster);
    svr.Post("/merge_policy", &merge_policy);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
