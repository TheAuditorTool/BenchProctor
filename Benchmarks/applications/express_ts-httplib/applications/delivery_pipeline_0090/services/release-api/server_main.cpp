#include <cstdlib>
#include "httplib.h"

void cut_release(const httplib::Request &, httplib::Response &);
void export_report(const httplib::Request &, httplib::Response &);
void merge_receipt(const httplib::Request &, httplib::Response &);
void build_policy(const httplib::Request &, httplib::Response &);
void reconcile_ledger(const httplib::Request &, httplib::Response &);
void summarize_approval(const httplib::Request &, httplib::Response &);
void enrich_release(const httplib::Request &, httplib::Response &);

struct CutReleaseHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { cut_release(req, res); } };
struct ExportReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_report(req, res); } };
struct MergeReceiptHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { merge_receipt(req, res); } };
struct BuildPolicyHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_policy(req, res); } };
struct ReconcileLedgerHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_ledger(req, res); } };
struct SummarizeApprovalHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_approval(req, res); } };
struct EnrichReleaseHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_release(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/cut_release", CutReleaseHandler{})
        .Post("/export_report", ExportReportHandler{})
        .Post("/merge_receipt", MergeReceiptHandler{})
        .Post("/build_policy", BuildPolicyHandler{})
        .Post("/reconcile_ledger", ReconcileLedgerHandler{})
        .Post("/summarize_approval", SummarizeApprovalHandler{})
        .Post("/enrich_release", EnrichReleaseHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
