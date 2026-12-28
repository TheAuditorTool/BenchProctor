#include <cstdlib>
#include "httplib.h"

void search_knowledge(const httplib::Request &, httplib::Response &);
void compact_record(const httplib::Request &, httplib::Response &);
void merge_record(const httplib::Request &, httplib::Response &);
void audit_threshold(const httplib::Request &, httplib::Response &);
void archive_manifest(const httplib::Request &, httplib::Response &);
void compact_summary(const httplib::Request &, httplib::Response &);
void reconcile_snapshot(const httplib::Request &, httplib::Response &);
void resolve_summary(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/search_knowledge", [](const httplib::Request &req, httplib::Response &res) { search_knowledge(req, res); });
    server->Post("/compact_record", [](const httplib::Request &req, httplib::Response &res) { compact_record(req, res); });
    server->Post("/merge_record", [](const httplib::Request &req, httplib::Response &res) { merge_record(req, res); });
    server->Post("/audit_threshold", [](const httplib::Request &req, httplib::Response &res) { audit_threshold(req, res); });
    server->Post("/archive_manifest", [](const httplib::Request &req, httplib::Response &res) { archive_manifest(req, res); });
    server->Post("/compact_summary", [](const httplib::Request &req, httplib::Response &res) { compact_summary(req, res); });
    server->Post("/reconcile_snapshot", [](const httplib::Request &req, httplib::Response &res) { reconcile_snapshot(req, res); });
    server->Post("/resolve_summary", [](const httplib::Request &req, httplib::Response &res) { resolve_summary(req, res); });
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
