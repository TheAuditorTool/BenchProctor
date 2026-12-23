#include <cstdlib>
#include "httplib.h"

void post_comment(const httplib::Request &, httplib::Response &);
void summarize_workspace(const httplib::Request &, httplib::Response &);
void render_index(const httplib::Request &, httplib::Response &);
void build_bundle(const httplib::Request &, httplib::Response &);
void prune_comment(const httplib::Request &, httplib::Response &);
void load_record(const httplib::Request &, httplib::Response &);
void enrich_threshold(const httplib::Request &, httplib::Response &);
void audit_summary(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/post_comment", [](const httplib::Request &req, httplib::Response &res) { post_comment(req, res); });
    server->Post("/summarize_workspace", [](const httplib::Request &req, httplib::Response &res) { summarize_workspace(req, res); });
    server->Post("/render_index", [](const httplib::Request &req, httplib::Response &res) { render_index(req, res); });
    server->Post("/build_bundle", [](const httplib::Request &req, httplib::Response &res) { build_bundle(req, res); });
    server->Post("/prune_comment", [](const httplib::Request &req, httplib::Response &res) { prune_comment(req, res); });
    server->Post("/load_record", [](const httplib::Request &req, httplib::Response &res) { load_record(req, res); });
    server->Post("/enrich_threshold/(.+)", [](const httplib::Request &req, httplib::Response &res) { enrich_threshold(req, res); });
    server->Post("/audit_summary", [](const httplib::Request &req, httplib::Response &res) { audit_summary(req, res); });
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
