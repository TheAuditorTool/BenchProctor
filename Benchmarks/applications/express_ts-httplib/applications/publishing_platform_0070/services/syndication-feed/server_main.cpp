#include <cstdlib>
#include "httplib.h"

void push_syndication(const httplib::Request &, httplib::Response &);
void render_revision(const httplib::Request &, httplib::Response &);
void build_manifest(const httplib::Request &, httplib::Response &);
void normalize_batch(const httplib::Request &, httplib::Response &);
void export_manifest(const httplib::Request &, httplib::Response &);
void publish_taxonomy(const httplib::Request &, httplib::Response &);
void summarize_report(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/push_syndication", &push_syndication);
    svr.Post("/render_revision", &render_revision);
    svr.Post("/build_manifest", &build_manifest);
    svr.Post("/normalize_batch", &normalize_batch);
    svr.Post("/export_manifest", &export_manifest);
    svr.Post("/publish_taxonomy", &publish_taxonomy);
    svr.Post("/summarize_report", &summarize_report);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
