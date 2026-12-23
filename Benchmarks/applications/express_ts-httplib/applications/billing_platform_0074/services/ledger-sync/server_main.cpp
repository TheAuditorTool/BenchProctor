#include <cstdlib>
#include "httplib.h"

void post_ledger_entry(const httplib::Request &, httplib::Response &);
void format_charge(const httplib::Request &, httplib::Response &);
void reconcile_policy(const httplib::Request &, httplib::Response &);
void summarize_summary(const httplib::Request &, httplib::Response &);
void archive_roster(const httplib::Request &, httplib::Response &);
void reconcile_report(const httplib::Request &, httplib::Response &);
void annotate_ledger(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/post_ledger_entry", [](const httplib::Request &req, httplib::Response &res) { post_ledger_entry(req, res); });
    server->Post("/format_charge", [](const httplib::Request &req, httplib::Response &res) { format_charge(req, res); });
    server->Post("/reconcile_policy", [](const httplib::Request &req, httplib::Response &res) { reconcile_policy(req, res); });
    server->Post("/summarize_summary", [](const httplib::Request &req, httplib::Response &res) { summarize_summary(req, res); });
    server->Post("/archive_roster", [](const httplib::Request &req, httplib::Response &res) { archive_roster(req, res); });
    server->Post("/reconcile_report", [](const httplib::Request &req, httplib::Response &res) { reconcile_report(req, res); });
    server->Post("/annotate_ledger", [](const httplib::Request &req, httplib::Response &res) { annotate_ledger(req, res); });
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
