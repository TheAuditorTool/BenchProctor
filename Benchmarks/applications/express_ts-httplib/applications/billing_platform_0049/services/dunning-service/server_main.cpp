#include <cstdlib>
#include "httplib.h"

void send_dunning_notice(const httplib::Request &, httplib::Response &);
void verify_profile(const httplib::Request &, httplib::Response &);
void collect_manifest(const httplib::Request &, httplib::Response &);
void fetch_schedule(const httplib::Request &, httplib::Response &);
void annotate_batch(const httplib::Request &, httplib::Response &);
void validate_summary(const httplib::Request &, httplib::Response &);
void publish_threshold(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/send_dunning_notice", [](const httplib::Request &req, httplib::Response &res) { send_dunning_notice(req, res); });
    server->Post("/verify_profile", [](const httplib::Request &req, httplib::Response &res) { verify_profile(req, res); });
    server->Post("/collect_manifest", [](const httplib::Request &req, httplib::Response &res) { collect_manifest(req, res); });
    server->Post("/fetch_schedule", [](const httplib::Request &req, httplib::Response &res) { fetch_schedule(req, res); });
    server->Post("/annotate_batch", [](const httplib::Request &req, httplib::Response &res) { annotate_batch(req, res); });
    server->Post("/validate_summary", [](const httplib::Request &req, httplib::Response &res) { validate_summary(req, res); });
    server->Post("/publish_threshold", [](const httplib::Request &req, httplib::Response &res) { publish_threshold(req, res); });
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
