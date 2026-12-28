#include <cstdlib>
#include "httplib.h"

void build_manifest(const httplib::Request &, httplib::Response &);
void merge_window(const httplib::Request &, httplib::Response &);
void publish_summary(const httplib::Request &, httplib::Response &);
void merge_policy(const httplib::Request &, httplib::Response &);
void archive_batch(const httplib::Request &, httplib::Response &);
void export_report(const httplib::Request &, httplib::Response &);
void merge_rendition(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/build_manifest", [](const httplib::Request &req, httplib::Response &res) { build_manifest(req, res); });
    server->Post("/merge_window", [](const httplib::Request &req, httplib::Response &res) { merge_window(req, res); });
    server->Post("/publish_summary", [](const httplib::Request &req, httplib::Response &res) { publish_summary(req, res); });
    server->Post("/merge_policy", [](const httplib::Request &req, httplib::Response &res) { merge_policy(req, res); });
    server->Post("/archive_batch", [](const httplib::Request &req, httplib::Response &res) { archive_batch(req, res); });
    server->Post("/export_report", [](const httplib::Request &req, httplib::Response &res) { export_report(req, res); });
    server->Post("/merge_rendition", [](const httplib::Request &req, httplib::Response &res) { merge_rendition(req, res); });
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
