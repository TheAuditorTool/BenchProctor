#include <cstdlib>
#include "httplib.h"

void issue_refund(const httplib::Request &, httplib::Response &);
void export_snapshot(const httplib::Request &, httplib::Response &);
void merge_checkpoint(const httplib::Request &, httplib::Response &);
void merge_dunning(const httplib::Request &, httplib::Response &);
void fetch_bundle(const httplib::Request &, httplib::Response &);
void resolve_config(const httplib::Request &, httplib::Response &);
void fetch_record(const httplib::Request &, httplib::Response &);

struct IssueRefundHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { issue_refund(req, res); } };
struct ExportSnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_snapshot(req, res); } };
struct MergeCheckpointHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { merge_checkpoint(req, res); } };
struct MergeDunningHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { merge_dunning(req, res); } };
struct FetchBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_bundle(req, res); } };
struct ResolveConfigHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { resolve_config(req, res); } };
struct FetchRecordHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_record(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/issue_refund", IssueRefundHandler{})
        .Post("/export_snapshot", ExportSnapshotHandler{})
        .Post("/merge_checkpoint", MergeCheckpointHandler{})
        .Post("/merge_dunning", MergeDunningHandler{})
        .Post("/fetch_bundle", FetchBundleHandler{})
        .Post("/resolve_config/(.+)", ResolveConfigHandler{})
        .Post("/fetch_record", FetchRecordHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
