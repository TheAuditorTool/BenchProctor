#include <cstdlib>
#include "httplib.h"

void record_decision(const httplib::Request &, httplib::Response &);
void prune_digest(const httplib::Request &, httplib::Response &);
void export_case(const httplib::Request &, httplib::Response &);
void validate_decision(const httplib::Request &, httplib::Response &);
void fetch_schedule(const httplib::Request &, httplib::Response &);
void reconcile_snapshot(const httplib::Request &, httplib::Response &);
void audit_summary(const httplib::Request &, httplib::Response &);

struct RecordDecisionHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { record_decision(req, res); } };
struct PruneDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_digest(req, res); } };
struct ExportCaseHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_case(req, res); } };
struct ValidateDecisionHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { validate_decision(req, res); } };
struct FetchScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_schedule(req, res); } };
struct ReconcileSnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_snapshot(req, res); } };
struct AuditSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_summary(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/record_decision", RecordDecisionHandler{})
        .Post("/prune_digest", PruneDigestHandler{})
        .Post("/export_case", ExportCaseHandler{})
        .Post("/validate_decision", ValidateDecisionHandler{})
        .Post("/fetch_schedule", FetchScheduleHandler{})
        .Post("/reconcile_snapshot", ReconcileSnapshotHandler{})
        .Post("/audit_summary", AuditSummaryHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
