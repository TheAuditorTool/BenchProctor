#include <cstdlib>
#include "httplib.h"

void edit_document(const httplib::Request &, httplib::Response &);
void rotate_report(const httplib::Request &, httplib::Response &);
void prune_bundle(const httplib::Request &, httplib::Response &);
void normalize_batch(const httplib::Request &, httplib::Response &);
void load_ledger(const httplib::Request &, httplib::Response &);
void summarize_bundle(const httplib::Request &, httplib::Response &);
void archive_bundle(const httplib::Request &, httplib::Response &);
void publish_manifest(const httplib::Request &, httplib::Response &);

struct EditDocumentHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { edit_document(req, res); } };
struct RotateReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { rotate_report(req, res); } };
struct PruneBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_bundle(req, res); } };
struct NormalizeBatchHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_batch(req, res); } };
struct LoadLedgerHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_ledger(req, res); } };
struct SummarizeBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_bundle(req, res); } };
struct ArchiveBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_bundle(req, res); } };
struct PublishManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { publish_manifest(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/edit_document", EditDocumentHandler{})
        .Post("/rotate_report", RotateReportHandler{})
        .Post("/prune_bundle", PruneBundleHandler{})
        .Post("/normalize_batch", NormalizeBatchHandler{})
        .Post("/load_ledger", LoadLedgerHandler{})
        .Post("/summarize_bundle", SummarizeBundleHandler{})
        .Post("/archive_bundle", ArchiveBundleHandler{})
        .Post("/publish_manifest/(.+)", PublishManifestHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
