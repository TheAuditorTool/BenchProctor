#include <cstdlib>
#include "httplib.h"

void build_manifest(const httplib::Request &, httplib::Response &);
void fetch_report(const httplib::Request &, httplib::Response &);
void enrich_carrier(const httplib::Request &, httplib::Response &);
void load_schedule(const httplib::Request &, httplib::Response &);
void reconcile_report(const httplib::Request &, httplib::Response &);
void build_threshold(const httplib::Request &, httplib::Response &);
void validate_label(const httplib::Request &, httplib::Response &);

struct BuildManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_manifest(req, res); } };
struct FetchReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_report(req, res); } };
struct EnrichCarrierHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_carrier(req, res); } };
struct LoadScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_schedule(req, res); } };
struct ReconcileReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_report(req, res); } };
struct BuildThresholdHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_threshold(req, res); } };
struct ValidateLabelHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { validate_label(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/build_manifest", BuildManifestHandler{})
        .Post("/fetch_report", FetchReportHandler{})
        .Post("/enrich_carrier", EnrichCarrierHandler{})
        .Post("/load_schedule", LoadScheduleHandler{})
        .Post("/reconcile_report", ReconcileReportHandler{})
        .Post("/build_threshold", BuildThresholdHandler{})
        .Post("/validate_label", ValidateLabelHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
