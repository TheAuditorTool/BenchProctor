#include <cstdlib>
#include "httplib.h"

void bridge_queue(const httplib::Request &, httplib::Response &);
void rotate_profile(const httplib::Request &, httplib::Response &);
void archive_receipt(const httplib::Request &, httplib::Response &);
void render_connector(const httplib::Request &, httplib::Response &);
void audit_receipt(const httplib::Request &, httplib::Response &);
void load_profile(const httplib::Request &, httplib::Response &);
void verify_index(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/bridge_queue", &bridge_queue);
    svr.Post("/rotate_profile", &rotate_profile);
    svr.Post("/archive_receipt", &archive_receipt);
    svr.Post("/render_connector", &render_connector);
    svr.Post("/audit_receipt", &audit_receipt);
    svr.Post("/load_profile", &load_profile);
    svr.Post("/verify_index", &verify_index);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
