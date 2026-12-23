#include <cstdlib>
#include "httplib.h"

void invite_member(const httplib::Request &, httplib::Response &);
void normalize_report(const httplib::Request &, httplib::Response &);
void annotate_workspace(const httplib::Request &, httplib::Response &);
void enrich_snapshot(const httplib::Request &, httplib::Response &);
void enrich_record(const httplib::Request &, httplib::Response &);
void verify_comment(const httplib::Request &, httplib::Response &);
void format_workspace(const httplib::Request &, httplib::Response &);
void resolve_document(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/invite_member", &invite_member);
    svr.Post("/normalize_report", &normalize_report);
    svr.Post("/annotate_workspace", &annotate_workspace);
    svr.Post("/enrich_snapshot", &enrich_snapshot);
    svr.Post("/enrich_record", &enrich_record);
    svr.Post("/verify_comment", &verify_comment);
    svr.Post("/format_workspace", &format_workspace);
    svr.Post("/resolve_document", &resolve_document);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
