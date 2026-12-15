#include <cstdlib>
#include "httplib.h"

void bridge_queue(const httplib::Request &, httplib::Response &);
void prune_manifest(const httplib::Request &, httplib::Response &);
void archive_bundle(const httplib::Request &, httplib::Response &);
void normalize_checkpoint(const httplib::Request &, httplib::Response &);
void build_batch(const httplib::Request &, httplib::Response &);
void fetch_batch(const httplib::Request &, httplib::Response &);
void verify_connector(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/bridge_queue", &bridge_queue);
    svr.Post("/prune_manifest", &prune_manifest);
    svr.Post("/archive_bundle", &archive_bundle);
    svr.Post("/normalize_checkpoint", &normalize_checkpoint);
    svr.Post("/build_batch", &build_batch);
    svr.Post("/fetch_batch", &fetch_batch);
    svr.Post("/verify_connector", &verify_connector);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
