#include <cstdlib>
#include "httplib.h"

void post_ledger_entry(const httplib::Request &, httplib::Response &);
void collect_threshold(const httplib::Request &, httplib::Response &);
void archive_digest(const httplib::Request &, httplib::Response &);
void export_record(const httplib::Request &, httplib::Response &);
void summarize_index(const httplib::Request &, httplib::Response &);
void merge_dunning(const httplib::Request &, httplib::Response &);
void render_invoice(const httplib::Request &, httplib::Response &);

static void mount_forwarded(httplib::Server *server)
{
    server->Post("/post_ledger_entry", [](const httplib::Request &req, httplib::Response &res) { post_ledger_entry(req, res); });
    server->Post("/collect_threshold", [](const httplib::Request &req, httplib::Response &res) { collect_threshold(req, res); });
    server->Post("/archive_digest", [](const httplib::Request &req, httplib::Response &res) { archive_digest(req, res); });
    server->Post("/export_record", [](const httplib::Request &req, httplib::Response &res) { export_record(req, res); });
    server->Post("/summarize_index", [](const httplib::Request &req, httplib::Response &res) { summarize_index(req, res); });
    server->Post("/merge_dunning", [](const httplib::Request &req, httplib::Response &res) { merge_dunning(req, res); });
    server->Post("/render_invoice", [](const httplib::Request &req, httplib::Response &res) { render_invoice(req, res); });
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
