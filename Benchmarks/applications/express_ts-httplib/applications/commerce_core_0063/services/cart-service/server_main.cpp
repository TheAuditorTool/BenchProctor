#include <cstdlib>
#include "httplib.h"

void update_cart(const httplib::Request &, httplib::Response &);
void publish_header(const httplib::Request &, httplib::Response &);
void summarize_promotion(const httplib::Request &, httplib::Response &);
void format_manifest(const httplib::Request &, httplib::Response &);
void verify_index(const httplib::Request &, httplib::Response &);
void load_header(const httplib::Request &, httplib::Response &);
void normalize_window(const httplib::Request &, httplib::Response &);
void annotate_manifest(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/update_cart", [](const httplib::Request &req, httplib::Response &res) { update_cart(req, res); });
    server->Post("/publish_header", [](const httplib::Request &req, httplib::Response &res) { publish_header(req, res); });
    server->Post("/summarize_promotion", [](const httplib::Request &req, httplib::Response &res) { summarize_promotion(req, res); });
    server->Post("/format_manifest", [](const httplib::Request &req, httplib::Response &res) { format_manifest(req, res); });
    server->Post("/verify_index", [](const httplib::Request &req, httplib::Response &res) { verify_index(req, res); });
    server->Post("/load_header", [](const httplib::Request &req, httplib::Response &res) { load_header(req, res); });
    server->Post("/normalize_window", [](const httplib::Request &req, httplib::Response &res) { normalize_window(req, res); });
    server->Post("/annotate_manifest", [](const httplib::Request &req, httplib::Response &res) { annotate_manifest(req, res); });
}

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    mount_forwarded(&svr);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
