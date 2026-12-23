#include <cstdlib>
#include "httplib.h"

void append_audit(const httplib::Request &, httplib::Response &);
void reconcile_config(const httplib::Request &, httplib::Response &);
void load_manifest(const httplib::Request &, httplib::Response &);
void prune_manifest(const httplib::Request &, httplib::Response &);
void collect_header(const httplib::Request &, httplib::Response &);
void fetch_record(const httplib::Request &, httplib::Response &);
void archive_secret(const httplib::Request &, httplib::Response &);

struct AppendAuditHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { append_audit(req, res); } };
struct ReconcileConfigHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_config(req, res); } };
struct LoadManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_manifest(req, res); } };
struct PruneManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_manifest(req, res); } };
struct CollectHeaderHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_header(req, res); } };
struct FetchRecordHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_record(req, res); } };
struct ArchiveSecretHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_secret(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/append_audit", AppendAuditHandler{})
        .Post("/reconcile_config", ReconcileConfigHandler{})
        .Post("/load_manifest", LoadManifestHandler{})
        .Post("/prune_manifest", PruneManifestHandler{})
        .Post("/collect_header", CollectHeaderHandler{})
        .Post("/fetch_record", FetchRecordHandler{})
        .Post("/archive_secret", ArchiveSecretHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
