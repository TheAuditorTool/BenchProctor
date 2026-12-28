#include <cstdlib>
#include "httplib.h"

void schedule_payout(const httplib::Request &, httplib::Response &);
void publish_profile(const httplib::Request &, httplib::Response &);
void load_profile(const httplib::Request &, httplib::Response &);
void format_batch(const httplib::Request &, httplib::Response &);
void verify_receipt(const httplib::Request &, httplib::Response &);
void publish_snapshot(const httplib::Request &, httplib::Response &);
void summarize_mandate(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/schedule_payout", [](const httplib::Request &req, httplib::Response &res) { schedule_payout(req, res); });
    server->Post("/publish_profile", [](const httplib::Request &req, httplib::Response &res) { publish_profile(req, res); });
    server->Post("/load_profile", [](const httplib::Request &req, httplib::Response &res) { load_profile(req, res); });
    server->Post("/format_batch", [](const httplib::Request &req, httplib::Response &res) { format_batch(req, res); });
    server->Post("/verify_receipt", [](const httplib::Request &req, httplib::Response &res) { verify_receipt(req, res); });
    server->Post("/publish_snapshot", [](const httplib::Request &req, httplib::Response &res) { publish_snapshot(req, res); });
    server->Post("/summarize_mandate", [](const httplib::Request &req, httplib::Response &res) { summarize_mandate(req, res); });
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
