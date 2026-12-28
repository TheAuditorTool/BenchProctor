#include <cstdlib>
#include "httplib.h"

void save_revision(const httplib::Request &, httplib::Response &);
void render_bundle(const httplib::Request &, httplib::Response &);
void render_header(const httplib::Request &, httplib::Response &);
void merge_config(const httplib::Request &, httplib::Response &);
void format_header(const httplib::Request &, httplib::Response &);
void annotate_index(const httplib::Request &, httplib::Response &);
void reconcile_record(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/save_revision", &save_revision);
    svr.Post("/render_bundle", &render_bundle);
    svr.Post("/render_header", &render_header);
    svr.Post("/merge_config", &merge_config);
    svr.Post("/format_header", &format_header);
    svr.Post("/annotate_index", &annotate_index);
    svr.Post("/reconcile_record", &reconcile_record);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
