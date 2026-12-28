#include <cstdlib>
#include "httplib.h"

void tag_taxonomy(const httplib::Request &, httplib::Response &);
void publish_syndication(const httplib::Request &, httplib::Response &);
void resolve_bundle(const httplib::Request &, httplib::Response &);
void resolve_syndication(const httplib::Request &, httplib::Response &);
void publish_revision(const httplib::Request &, httplib::Response &);
void merge_revision(const httplib::Request &, httplib::Response &);
void format_digest(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/tag_taxonomy", &tag_taxonomy);
    svr.Post("/publish_syndication", &publish_syndication);
    svr.Post("/resolve_bundle", &resolve_bundle);
    svr.Post("/resolve_syndication", &resolve_syndication);
    svr.Post("/publish_revision", &publish_revision);
    svr.Post("/merge_revision", &merge_revision);
    svr.Post("/format_digest", &format_digest);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
