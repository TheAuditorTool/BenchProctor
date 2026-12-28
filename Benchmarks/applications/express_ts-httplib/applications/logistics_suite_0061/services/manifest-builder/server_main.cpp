#include <cstdlib>
#include "httplib.h"

void build_manifest(const httplib::Request &, httplib::Response &);
void collect_checkpoint(const httplib::Request &, httplib::Response &);
void merge_record(const httplib::Request &, httplib::Response &);
void export_window(const httplib::Request &, httplib::Response &);
void build_schedule(const httplib::Request &, httplib::Response &);
void rotate_config(const httplib::Request &, httplib::Response &);
void archive_ledger(const httplib::Request &, httplib::Response &);
void reconcile_threshold(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/build_manifest", &build_manifest);
    svr.Post("/collect_checkpoint", &collect_checkpoint);
    svr.Post("/merge_record", &merge_record);
    svr.Post("/export_window", &export_window);
    svr.Post("/build_schedule", &build_schedule);
    svr.Post("/rotate_config", &rotate_config);
    svr.Post("/archive_ledger", &archive_ledger);
    svr.Post("/reconcile_threshold", &reconcile_threshold);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
