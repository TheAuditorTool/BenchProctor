#include <cstdlib>
#include "httplib.h"

void schedule_publication(const httplib::Request &, httplib::Response &);
void normalize_article(const httplib::Request &, httplib::Response &);
void compact_manifest(const httplib::Request &, httplib::Response &);
void resolve_record(const httplib::Request &, httplib::Response &);
void normalize_threshold(const httplib::Request &, httplib::Response &);
void summarize_batch(const httplib::Request &, httplib::Response &);
void format_index(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/schedule_publication", [](const httplib::Request &req, httplib::Response &res) { schedule_publication(req, res); });
    server->Post("/normalize_article", [](const httplib::Request &req, httplib::Response &res) { normalize_article(req, res); });
    server->Post("/compact_manifest", [](const httplib::Request &req, httplib::Response &res) { compact_manifest(req, res); });
    server->Post("/resolve_record", [](const httplib::Request &req, httplib::Response &res) { resolve_record(req, res); });
    server->Post("/normalize_threshold", [](const httplib::Request &req, httplib::Response &res) { normalize_threshold(req, res); });
    server->Post("/summarize_batch", [](const httplib::Request &req, httplib::Response &res) { summarize_batch(req, res); });
    server->Post("/format_index", [](const httplib::Request &req, httplib::Response &res) { format_index(req, res); });
}

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    mount_forwarded(&svr);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
