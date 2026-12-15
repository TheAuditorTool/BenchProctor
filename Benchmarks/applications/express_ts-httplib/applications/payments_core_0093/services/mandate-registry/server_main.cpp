#include <cstdlib>
#include "httplib.h"

void register_mandate(const httplib::Request &, httplib::Response &);
void merge_threshold(const httplib::Request &, httplib::Response &);
void reconcile_header(const httplib::Request &, httplib::Response &);
void validate_batch(const httplib::Request &, httplib::Response &);
void export_mandate(const httplib::Request &, httplib::Response &);
void enrich_checkpoint(const httplib::Request &, httplib::Response &);
void collect_threshold(const httplib::Request &, httplib::Response &);
void normalize_bundle(const httplib::Request &, httplib::Response &);

struct RegisterMandateHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { register_mandate(req, res); } };
struct MergeThresholdHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { merge_threshold(req, res); } };
struct ReconcileHeaderHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_header(req, res); } };
struct ValidateBatchHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { validate_batch(req, res); } };
struct ExportMandateHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_mandate(req, res); } };
struct EnrichCheckpointHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_checkpoint(req, res); } };
struct CollectThresholdHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_threshold(req, res); } };
struct NormalizeBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_bundle(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/register_mandate", RegisterMandateHandler{})
        .Post("/merge_threshold", MergeThresholdHandler{})
        .Post("/reconcile_header", ReconcileHeaderHandler{})
        .Post("/validate_batch", ValidateBatchHandler{})
        .Post("/export_mandate", ExportMandateHandler{})
        .Post("/enrich_checkpoint", EnrichCheckpointHandler{})
        .Post("/collect_threshold", CollectThresholdHandler{})
        .Post("/normalize_bundle", NormalizeBundleHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
