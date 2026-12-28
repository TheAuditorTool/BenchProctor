#include <cstdlib>
#include "httplib.h"

void compose_template(const httplib::Request &, httplib::Response &);
void merge_subscription(const httplib::Request &, httplib::Response &);
void merge_message(const httplib::Request &, httplib::Response &);
void merge_record(const httplib::Request &, httplib::Response &);
void reconcile_delivery(const httplib::Request &, httplib::Response &);
void rotate_ledger(const httplib::Request &, httplib::Response &);
void publish_batch(const httplib::Request &, httplib::Response &);
void collect_checkpoint(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/compose_template", [](const httplib::Request &req, httplib::Response &res) { compose_template(req, res); });
    server->Post("/merge_subscription", [](const httplib::Request &req, httplib::Response &res) { merge_subscription(req, res); });
    server->Post("/merge_message", [](const httplib::Request &req, httplib::Response &res) { merge_message(req, res); });
    server->Post("/merge_record", [](const httplib::Request &req, httplib::Response &res) { merge_record(req, res); });
    server->Post("/reconcile_delivery", [](const httplib::Request &req, httplib::Response &res) { reconcile_delivery(req, res); });
    server->Post("/rotate_ledger", [](const httplib::Request &req, httplib::Response &res) { rotate_ledger(req, res); });
    server->Post("/publish_batch", [](const httplib::Request &req, httplib::Response &res) { publish_batch(req, res); });
    server->Post("/collect_checkpoint", [](const httplib::Request &req, httplib::Response &res) { collect_checkpoint(req, res); });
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
