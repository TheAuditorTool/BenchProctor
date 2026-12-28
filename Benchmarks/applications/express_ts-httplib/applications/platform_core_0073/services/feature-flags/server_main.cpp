#include <cstdlib>
#include "httplib.h"

void evaluate_flag(const httplib::Request &, httplib::Response &);
void archive_schedule(const httplib::Request &, httplib::Response &);
void export_schedule(const httplib::Request &, httplib::Response &);
void build_receipt(const httplib::Request &, httplib::Response &);
void compact_ledger(const httplib::Request &, httplib::Response &);
void format_checkpoint(const httplib::Request &, httplib::Response &);
void summarize_report(const httplib::Request &, httplib::Response &);
void merge_secret(const httplib::Request &, httplib::Response &);

struct EvaluateFlagHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { evaluate_flag(req, res); } };
struct ArchiveScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_schedule(req, res); } };
struct ExportScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_schedule(req, res); } };
struct BuildReceiptHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_receipt(req, res); } };
struct CompactLedgerHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { compact_ledger(req, res); } };
struct FormatCheckpointHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_checkpoint(req, res); } };
struct SummarizeReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_report(req, res); } };
struct MergeSecretHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { merge_secret(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/evaluate_flag", EvaluateFlagHandler{})
        .Post("/archive_schedule", ArchiveScheduleHandler{})
        .Post("/export_schedule", ExportScheduleHandler{})
        .Post("/build_receipt", BuildReceiptHandler{})
        .Post("/compact_ledger", CompactLedgerHandler{})
        .Post("/format_checkpoint", FormatCheckpointHandler{})
        .Post("/summarize_report", SummarizeReportHandler{})
        .Post("/merge_secret", MergeSecretHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
