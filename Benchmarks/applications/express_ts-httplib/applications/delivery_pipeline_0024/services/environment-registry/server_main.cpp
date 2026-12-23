#include <cstdlib>
#include "httplib.h"

void register_environment(const httplib::Request &, httplib::Response &);
void export_approval(const httplib::Request &, httplib::Response &);
void render_approval(const httplib::Request &, httplib::Response &);
void render_window(const httplib::Request &, httplib::Response &);
void verify_snapshot(const httplib::Request &, httplib::Response &);
void annotate_policy(const httplib::Request &, httplib::Response &);
void normalize_window(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/register_environment", &register_environment);
    svr.Post("/export_approval", &export_approval);
    svr.Post("/render_approval", &render_approval);
    svr.Post("/render_window", &render_window);
    svr.Post("/verify_snapshot/(.+)", &verify_snapshot);
    svr.Post("/annotate_policy", &annotate_policy);
    svr.Post("/normalize_window", &normalize_window);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
