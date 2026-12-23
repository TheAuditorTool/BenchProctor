#include <cstdlib>
#include "httplib.h"

void fetch_secret(const httplib::Request &, httplib::Response &);
void prune_receipt(const httplib::Request &, httplib::Response &);
void normalize_checkpoint(const httplib::Request &, httplib::Response &);
void reconcile_bundle(const httplib::Request &, httplib::Response &);
void export_manifest(const httplib::Request &, httplib::Response &);
void format_bundle(const httplib::Request &, httplib::Response &);
void summarize_batch(const httplib::Request &, httplib::Response &);
void export_roster(const httplib::Request &, httplib::Response &);

struct FetchSecretHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_secret(req, res); } };
struct PruneReceiptHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_receipt(req, res); } };
struct NormalizeCheckpointHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_checkpoint(req, res); } };
struct ReconcileBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_bundle(req, res); } };
struct ExportManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_manifest(req, res); } };
struct FormatBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_bundle(req, res); } };
struct SummarizeBatchHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_batch(req, res); } };
struct ExportRosterHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_roster(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/fetch_secret", FetchSecretHandler{})
        .Post("/prune_receipt", PruneReceiptHandler{})
        .Post("/normalize_checkpoint", NormalizeCheckpointHandler{})
        .Post("/reconcile_bundle", ReconcileBundleHandler{})
        .Post("/export_manifest", ExportManifestHandler{})
        .Post("/format_bundle", FormatBundleHandler{})
        .Post("/summarize_batch", SummarizeBatchHandler{})
        .Post("/export_roster", ExportRosterHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
