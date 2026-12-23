#include <cstdlib>
#include "httplib.h"

void extract_text(const httplib::Request &, httplib::Response &);
void audit_summary(const httplib::Request &, httplib::Response &);
void fetch_manifest(const httplib::Request &, httplib::Response &);
void normalize_digest(const httplib::Request &, httplib::Response &);
void render_batch(const httplib::Request &, httplib::Response &);
void format_header(const httplib::Request &, httplib::Response &);
void reconcile_checkpoint(const httplib::Request &, httplib::Response &);
void format_conversion(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/extract_text", &extract_text);
    svr.Post("/audit_summary", &audit_summary);
    svr.Post("/fetch_manifest", &fetch_manifest);
    svr.Post("/normalize_digest", &normalize_digest);
    svr.Post("/render_batch", &render_batch);
    svr.Post("/format_header", &format_header);
    svr.Post("/reconcile_checkpoint", &reconcile_checkpoint);
    svr.Post("/format_conversion/(.+)", &format_conversion);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
