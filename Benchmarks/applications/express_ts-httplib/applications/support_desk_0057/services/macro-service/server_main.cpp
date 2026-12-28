#include <cstdlib>
#include "httplib.h"

void apply_macro(const httplib::Request &, httplib::Response &);
void reconcile_record(const httplib::Request &, httplib::Response &);
void rotate_schedule(const httplib::Request &, httplib::Response &);
void build_header(const httplib::Request &, httplib::Response &);
void publish_batch(const httplib::Request &, httplib::Response &);
void normalize_ledger(const httplib::Request &, httplib::Response &);
void rotate_macro(const httplib::Request &, httplib::Response &);
void export_snapshot(const httplib::Request &, httplib::Response &);

struct ApplyMacroHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { apply_macro(req, res); } };
struct ReconcileRecordHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_record(req, res); } };
struct RotateScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { rotate_schedule(req, res); } };
struct BuildHeaderHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_header(req, res); } };
struct PublishBatchHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { publish_batch(req, res); } };
struct NormalizeLedgerHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_ledger(req, res); } };
struct RotateMacroHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { rotate_macro(req, res); } };
struct ExportSnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_snapshot(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/apply_macro", ApplyMacroHandler{})
        .Post("/reconcile_record", ReconcileRecordHandler{})
        .Post("/rotate_schedule", RotateScheduleHandler{})
        .Post("/build_header", BuildHeaderHandler{})
        .Post("/publish_batch", PublishBatchHandler{})
        .Post("/normalize_ledger", NormalizeLedgerHandler{})
        .Post("/rotate_macro", RotateMacroHandler{})
        .Post("/export_snapshot", ExportSnapshotHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
