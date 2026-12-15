#include <cstdlib>
#include "httplib.h"

void apply_promo(const httplib::Request &, httplib::Response &);
void fetch_batch(const httplib::Request &, httplib::Response &);
void publish_config(const httplib::Request &, httplib::Response &);
void rotate_schedule(const httplib::Request &, httplib::Response &);
void merge_policy(const httplib::Request &, httplib::Response &);
void resolve_profile(const httplib::Request &, httplib::Response &);
void archive_record(const httplib::Request &, httplib::Response &);
void resolve_threshold(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/apply_promo", &apply_promo);
    svr.Post("/fetch_batch", &fetch_batch);
    svr.Post("/publish_config", &publish_config);
    svr.Post("/rotate_schedule/(.+)", &rotate_schedule);
    svr.Post("/merge_policy", &merge_policy);
    svr.Post("/resolve_profile", &resolve_profile);
    svr.Post("/archive_record", &archive_record);
    svr.Post("/resolve_threshold", &resolve_threshold);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
