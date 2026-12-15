#include <cstdlib>
#include "httplib.h"

void enforce_quota(const httplib::Request &, httplib::Response &);
void reconcile_digest(const httplib::Request &, httplib::Response &);
void prune_batch(const httplib::Request &, httplib::Response &);
void compact_flag(const httplib::Request &, httplib::Response &);
void verify_quota(const httplib::Request &, httplib::Response &);
void enrich_report(const httplib::Request &, httplib::Response &);
void collect_profile(const httplib::Request &, httplib::Response &);
void export_checkpoint(const httplib::Request &, httplib::Response &);

struct EnforceQuotaHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enforce_quota(req, res); } };
struct ReconcileDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_digest(req, res); } };
struct PruneBatchHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_batch(req, res); } };
struct CompactFlagHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { compact_flag(req, res); } };
struct VerifyQuotaHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_quota(req, res); } };
struct EnrichReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_report(req, res); } };
struct CollectProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_profile(req, res); } };
struct ExportCheckpointHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_checkpoint(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/enforce_quota", EnforceQuotaHandler{})
        .Post("/reconcile_digest", ReconcileDigestHandler{})
        .Post("/prune_batch", PruneBatchHandler{})
        .Post("/compact_flag", CompactFlagHandler{})
        .Post("/verify_quota", VerifyQuotaHandler{})
        .Post("/enrich_report", EnrichReportHandler{})
        .Post("/collect_profile", CollectProfileHandler{})
        .Post("/export_checkpoint", ExportCheckpointHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
