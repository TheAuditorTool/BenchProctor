#include <cstdlib>
#include "httplib.h"

void apply_watermark(const httplib::Request &, httplib::Response &);
void rotate_stream(const httplib::Request &, httplib::Response &);
void resolve_batch(const httplib::Request &, httplib::Response &);
void build_asset(const httplib::Request &, httplib::Response &);
void archive_rendition(const httplib::Request &, httplib::Response &);
void archive_bundle(const httplib::Request &, httplib::Response &);
void load_batch(const httplib::Request &, httplib::Response &);
void summarize_threshold(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/apply_watermark", &apply_watermark);
    svr.Post("/rotate_stream", &rotate_stream);
    svr.Post("/resolve_batch", &resolve_batch);
    svr.Post("/build_asset", &build_asset);
    svr.Post("/archive_rendition/(.+)", &archive_rendition);
    svr.Post("/archive_bundle", &archive_bundle);
    svr.Post("/load_batch", &load_batch);
    svr.Post("/summarize_threshold", &summarize_threshold);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
