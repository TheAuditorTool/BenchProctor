#include <cstdlib>
#include "httplib.h"

void schedule_publication(const httplib::Request &, httplib::Response &);
void format_profile(const httplib::Request &, httplib::Response &);
void rotate_taxonomy(const httplib::Request &, httplib::Response &);
void validate_snapshot(const httplib::Request &, httplib::Response &);
void resolve_roster(const httplib::Request &, httplib::Response &);
void normalize_article(const httplib::Request &, httplib::Response &);
void export_taxonomy(const httplib::Request &, httplib::Response &);
void resolve_article(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/schedule_publication", &schedule_publication);
    svr.Post("/format_profile", &format_profile);
    svr.Post("/rotate_taxonomy", &rotate_taxonomy);
    svr.Post("/validate_snapshot", &validate_snapshot);
    svr.Post("/resolve_roster", &resolve_roster);
    svr.Post("/normalize_article", &normalize_article);
    svr.Post("/export_taxonomy", &export_taxonomy);
    svr.Post("/resolve_article", &resolve_article);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
