#include <cstdlib>
#include "httplib.h"

void attach_asset(const httplib::Request &, httplib::Response &);
void load_record(const httplib::Request &, httplib::Response &);
void compact_config(const httplib::Request &, httplib::Response &);
void archive_syndication(const httplib::Request &, httplib::Response &);
void publish_record(const httplib::Request &, httplib::Response &);
void summarize_article(const httplib::Request &, httplib::Response &);
void format_digest(const httplib::Request &, httplib::Response &);
void export_config(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/attach_asset", &attach_asset);
    svr.Post("/load_record", &load_record);
    svr.Post("/compact_config", &compact_config);
    svr.Post("/archive_syndication", &archive_syndication);
    svr.Post("/publish_record", &publish_record);
    svr.Post("/summarize_article", &summarize_article);
    svr.Post("/format_digest", &format_digest);
    svr.Post("/export_config", &export_config);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
