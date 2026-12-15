#include <cstdlib>
#include "httplib.h"

void purge_cdn(const httplib::Request &, httplib::Response &);
void load_config(const httplib::Request &, httplib::Response &);
void format_stream(const httplib::Request &, httplib::Response &);
void build_index(const httplib::Request &, httplib::Response &);
void export_checkpoint(const httplib::Request &, httplib::Response &);
void rotate_policy(const httplib::Request &, httplib::Response &);
void rotate_stream(const httplib::Request &, httplib::Response &);
void load_rendition(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/purge_cdn", &purge_cdn);
    svr.Post("/load_config", &load_config);
    svr.Post("/format_stream", &format_stream);
    svr.Post("/build_index", &build_index);
    svr.Post("/export_checkpoint", &export_checkpoint);
    svr.Post("/rotate_policy", &rotate_policy);
    svr.Post("/rotate_stream", &rotate_stream);
    svr.Post("/load_rendition", &load_rendition);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
