#include <cstdlib>
#include "httplib.h"

void ingest_metric(const httplib::Request &, httplib::Response &);
void fetch_ledger(const httplib::Request &, httplib::Response &);
void reconcile_receipt(const httplib::Request &, httplib::Response &);
void archive_receipt(const httplib::Request &, httplib::Response &);
void merge_schedule(const httplib::Request &, httplib::Response &);
void collect_batch(const httplib::Request &, httplib::Response &);
void merge_report(const httplib::Request &, httplib::Response &);
void summarize_metric(const httplib::Request &, httplib::Response &);

struct IngestMetricHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { ingest_metric(req, res); } };
struct FetchLedgerHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_ledger(req, res); } };
struct ReconcileReceiptHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_receipt(req, res); } };
struct ArchiveReceiptHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_receipt(req, res); } };
struct MergeScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { merge_schedule(req, res); } };
struct CollectBatchHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_batch(req, res); } };
struct MergeReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { merge_report(req, res); } };
struct SummarizeMetricHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_metric(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/ingest_metric", IngestMetricHandler{})
        .Post("/fetch_ledger", FetchLedgerHandler{})
        .Post("/reconcile_receipt", ReconcileReceiptHandler{})
        .Post("/archive_receipt", ArchiveReceiptHandler{})
        .Post("/merge_schedule", MergeScheduleHandler{})
        .Post("/collect_batch", CollectBatchHandler{})
        .Post("/merge_report", MergeReportHandler{})
        .Post("/summarize_metric", SummarizeMetricHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
