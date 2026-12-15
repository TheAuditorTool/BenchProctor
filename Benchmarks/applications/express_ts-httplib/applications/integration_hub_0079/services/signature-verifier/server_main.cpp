#include <cstdlib>
#include "httplib.h"

void verify_signature(const httplib::Request &, httplib::Response &);
void render_schedule(const httplib::Request &, httplib::Response &);
void resolve_window(const httplib::Request &, httplib::Response &);
void load_connector(const httplib::Request &, httplib::Response &);
void normalize_report(const httplib::Request &, httplib::Response &);
void fetch_summary(const httplib::Request &, httplib::Response &);
void annotate_ledger(const httplib::Request &, httplib::Response &);
void summarize_connector(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/verify_signature", [](const httplib::Request &req, httplib::Response &res) { verify_signature(req, res); });
    server->Post("/render_schedule/(.+)", [](const httplib::Request &req, httplib::Response &res) { render_schedule(req, res); });
    server->Post("/resolve_window", [](const httplib::Request &req, httplib::Response &res) { resolve_window(req, res); });
    server->Post("/load_connector", [](const httplib::Request &req, httplib::Response &res) { load_connector(req, res); });
    server->Post("/normalize_report", [](const httplib::Request &req, httplib::Response &res) { normalize_report(req, res); });
    server->Post("/fetch_summary", [](const httplib::Request &req, httplib::Response &res) { fetch_summary(req, res); });
    server->Post("/annotate_ledger", [](const httplib::Request &req, httplib::Response &res) { annotate_ledger(req, res); });
    server->Post("/summarize_connector", [](const httplib::Request &req, httplib::Response &res) { summarize_connector(req, res); });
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
