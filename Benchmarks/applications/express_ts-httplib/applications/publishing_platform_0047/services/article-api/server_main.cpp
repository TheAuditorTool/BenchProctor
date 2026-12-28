#include <cstdlib>
#include "httplib.h"

void draft_article(const httplib::Request &, httplib::Response &);
void format_policy(const httplib::Request &, httplib::Response &);
void merge_article(const httplib::Request &, httplib::Response &);
void publish_schedule(const httplib::Request &, httplib::Response &);
void export_threshold(const httplib::Request &, httplib::Response &);
void summarize_report(const httplib::Request &, httplib::Response &);
void build_profile(const httplib::Request &, httplib::Response &);
void normalize_checkpoint(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/draft_article", [](const httplib::Request &req, httplib::Response &res) { draft_article(req, res); });
    server->Post("/format_policy", [](const httplib::Request &req, httplib::Response &res) { format_policy(req, res); });
    server->Post("/merge_article", [](const httplib::Request &req, httplib::Response &res) { merge_article(req, res); });
    server->Post("/publish_schedule", [](const httplib::Request &req, httplib::Response &res) { publish_schedule(req, res); });
    server->Post("/export_threshold", [](const httplib::Request &req, httplib::Response &res) { export_threshold(req, res); });
    server->Post("/summarize_report", [](const httplib::Request &req, httplib::Response &res) { summarize_report(req, res); });
    server->Post("/build_profile", [](const httplib::Request &req, httplib::Response &res) { build_profile(req, res); });
    server->Post("/normalize_checkpoint", [](const httplib::Request &req, httplib::Response &res) { normalize_checkpoint(req, res); });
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
