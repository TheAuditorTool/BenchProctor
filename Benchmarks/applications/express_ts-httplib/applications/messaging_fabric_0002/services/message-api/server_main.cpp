#include <cstdlib>
#include "httplib.h"

void publish_message(const httplib::Request &, httplib::Response &);
void normalize_window(const httplib::Request &, httplib::Response &);
void resolve_batch(const httplib::Request &, httplib::Response &);
void render_snapshot(const httplib::Request &, httplib::Response &);
void load_window(const httplib::Request &, httplib::Response &);
void fetch_threshold(const httplib::Request &, httplib::Response &);
void render_manifest(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/publish_message", &publish_message);
    svr.Post("/normalize_window", &normalize_window);
    svr.Post("/resolve_batch", &resolve_batch);
    svr.Post("/render_snapshot", &render_snapshot);
    svr.Post("/load_window", &load_window);
    svr.Post("/fetch_threshold", &fetch_threshold);
    svr.Post("/render_manifest", &render_manifest);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
