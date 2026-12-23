#include <cstdlib>
#include "httplib.h"

void poll_tracking(const httplib::Request &, httplib::Response &);
void publish_report(const httplib::Request &, httplib::Response &);
void export_receipt(const httplib::Request &, httplib::Response &);
void reconcile_policy(const httplib::Request &, httplib::Response &);
void collect_snapshot(const httplib::Request &, httplib::Response &);
void merge_report(const httplib::Request &, httplib::Response &);
void export_digest(const httplib::Request &, httplib::Response &);

struct PollTrackingHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { poll_tracking(req, res); } };
struct PublishReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { publish_report(req, res); } };
struct ExportReceiptHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_receipt(req, res); } };
struct ReconcilePolicyHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_policy(req, res); } };
struct CollectSnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_snapshot(req, res); } };
struct MergeReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { merge_report(req, res); } };
struct ExportDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_digest(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/poll_tracking", PollTrackingHandler{})
        .Post("/publish_report", PublishReportHandler{})
        .Post("/export_receipt", ExportReceiptHandler{})
        .Post("/reconcile_policy", ReconcilePolicyHandler{})
        .Post("/collect_snapshot", CollectSnapshotHandler{})
        .Post("/merge_report", MergeReportHandler{})
        .Post("/export_digest", ExportDigestHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
