#include <cstdlib>
#include "httplib.h"

void run_deploy(const httplib::Request &, httplib::Response &);
void summarize_header(const httplib::Request &, httplib::Response &);
void rotate_schedule(const httplib::Request &, httplib::Response &);
void merge_header(const httplib::Request &, httplib::Response &);
void reconcile_batch(const httplib::Request &, httplib::Response &);
void load_summary(const httplib::Request &, httplib::Response &);
void verify_schedule(const httplib::Request &, httplib::Response &);
void fetch_snapshot(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/run_deploy", [](const httplib::Request &req, httplib::Response &res) { run_deploy(req, res); });
    server->Post("/summarize_header", [](const httplib::Request &req, httplib::Response &res) { summarize_header(req, res); });
    server->Post("/rotate_schedule", [](const httplib::Request &req, httplib::Response &res) { rotate_schedule(req, res); });
    server->Post("/merge_header", [](const httplib::Request &req, httplib::Response &res) { merge_header(req, res); });
    server->Post("/reconcile_batch", [](const httplib::Request &req, httplib::Response &res) { reconcile_batch(req, res); });
    server->Post("/load_summary", [](const httplib::Request &req, httplib::Response &res) { load_summary(req, res); });
    server->Post("/verify_schedule", [](const httplib::Request &req, httplib::Response &res) { verify_schedule(req, res); });
    server->Post("/fetch_snapshot", [](const httplib::Request &req, httplib::Response &res) { fetch_snapshot(req, res); });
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
