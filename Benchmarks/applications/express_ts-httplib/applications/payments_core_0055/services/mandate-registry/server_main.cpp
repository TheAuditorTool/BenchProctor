#include <cstdlib>
#include "httplib.h"

void register_mandate(const httplib::Request &, httplib::Response &);
void archive_window(const httplib::Request &, httplib::Response &);
void format_dispute(const httplib::Request &, httplib::Response &);
void export_report(const httplib::Request &, httplib::Response &);
void reconcile_checkpoint(const httplib::Request &, httplib::Response &);
void summarize_bundle(const httplib::Request &, httplib::Response &);
void export_ledger(const httplib::Request &, httplib::Response &);
void archive_bundle(const httplib::Request &, httplib::Response &);

struct RegisterMandateHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { register_mandate(req, res); } };
struct ArchiveWindowHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_window(req, res); } };
struct FormatDisputeHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_dispute(req, res); } };
struct ExportReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_report(req, res); } };
struct ReconcileCheckpointHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_checkpoint(req, res); } };
struct SummarizeBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_bundle(req, res); } };
struct ExportLedgerHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_ledger(req, res); } };
struct ArchiveBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_bundle(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/register_mandate", RegisterMandateHandler{})
        .Post("/archive_window", ArchiveWindowHandler{})
        .Post("/format_dispute", FormatDisputeHandler{})
        .Post("/export_report", ExportReportHandler{})
        .Post("/reconcile_checkpoint", ReconcileCheckpointHandler{})
        .Post("/summarize_bundle", SummarizeBundleHandler{})
        .Post("/export_ledger", ExportLedgerHandler{})
        .Post("/archive_bundle", ArchiveBundleHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
