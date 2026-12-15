#include <cstdlib>
#include "httplib.h"

void render_thumbnail(const httplib::Request &, httplib::Response &);
void load_ledger(const httplib::Request &, httplib::Response &);
void merge_window(const httplib::Request &, httplib::Response &);
void enrich_rendition(const httplib::Request &, httplib::Response &);
void compact_ledger(const httplib::Request &, httplib::Response &);
void format_config(const httplib::Request &, httplib::Response &);
void load_digest(const httplib::Request &, httplib::Response &);
void validate_digest(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/render_thumbnail", &render_thumbnail);
    svr.Post("/load_ledger", &load_ledger);
    svr.Post("/merge_window", &merge_window);
    svr.Post("/enrich_rendition", &enrich_rendition);
    svr.Post("/compact_ledger/(.+)", &compact_ledger);
    svr.Post("/format_config", &format_config);
    svr.Post("/load_digest", &load_digest);
    svr.Post("/validate_digest", &validate_digest);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
