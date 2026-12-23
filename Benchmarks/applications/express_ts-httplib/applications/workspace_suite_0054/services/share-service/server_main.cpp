#include <cstdlib>
#include "httplib.h"

void grant_share(const httplib::Request &, httplib::Response &);
void verify_header(const httplib::Request &, httplib::Response &);
void format_comment(const httplib::Request &, httplib::Response &);
void annotate_manifest(const httplib::Request &, httplib::Response &);
void merge_digest(const httplib::Request &, httplib::Response &);
void verify_profile(const httplib::Request &, httplib::Response &);
void compact_header(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/grant_share", &grant_share);
    svr.Post("/verify_header", &verify_header);
    svr.Post("/format_comment", &format_comment);
    svr.Post("/annotate_manifest", &annotate_manifest);
    svr.Post("/merge_digest", &merge_digest);
    svr.Post("/verify_profile", &verify_profile);
    svr.Post("/compact_header", &compact_header);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
