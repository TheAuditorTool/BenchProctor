#include <cstdlib>
#include "httplib.h"

void attach_asset(const httplib::Request &, httplib::Response &);
void reconcile_header(const httplib::Request &, httplib::Response &);
void merge_taxonomy(const httplib::Request &, httplib::Response &);
void fetch_revision(const httplib::Request &, httplib::Response &);
void render_threshold(const httplib::Request &, httplib::Response &);
void archive_window(const httplib::Request &, httplib::Response &);
void compact_roster(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/attach_asset", &attach_asset);
    svr.Post("/reconcile_header", &reconcile_header);
    svr.Post("/merge_taxonomy", &merge_taxonomy);
    svr.Post("/fetch_revision", &fetch_revision);
    svr.Post("/render_threshold", &render_threshold);
    svr.Post("/archive_window", &archive_window);
    svr.Post("/compact_roster", &compact_roster);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
