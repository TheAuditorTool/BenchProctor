#include <cstdlib>
#include "httplib.h"

void register_partner(const httplib::Request &, httplib::Response &);
void rotate_snapshot(const httplib::Request &, httplib::Response &);
void publish_snapshot(const httplib::Request &, httplib::Response &);
void load_digest(const httplib::Request &, httplib::Response &);
void normalize_ledger(const httplib::Request &, httplib::Response &);
void publish_ledger(const httplib::Request &, httplib::Response &);
void render_report(const httplib::Request &, httplib::Response &);
void format_config(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/register_partner", &register_partner);
    svr.Post("/rotate_snapshot", &rotate_snapshot);
    svr.Post("/publish_snapshot", &publish_snapshot);
    svr.Post("/load_digest", &load_digest);
    svr.Post("/normalize_ledger", &normalize_ledger);
    svr.Post("/publish_ledger", &publish_ledger);
    svr.Post("/render_report", &render_report);
    svr.Post("/format_config", &format_config);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
