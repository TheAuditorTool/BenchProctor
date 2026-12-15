#include <cstdlib>
#include "httplib.h"

void hold_reservation(const httplib::Request &, httplib::Response &);
void reconcile_snapshot(const httplib::Request &, httplib::Response &);
void reconcile_window(const httplib::Request &, httplib::Response &);
void export_report(const httplib::Request &, httplib::Response &);
void resolve_snapshot(const httplib::Request &, httplib::Response &);
void load_header(const httplib::Request &, httplib::Response &);
void merge_report(const httplib::Request &, httplib::Response &);
void render_policy(const httplib::Request &, httplib::Response &);

struct HoldReservationHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { hold_reservation(req, res); } };
struct ReconcileSnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_snapshot(req, res); } };
struct ReconcileWindowHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_window(req, res); } };
struct ExportReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_report(req, res); } };
struct ResolveSnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { resolve_snapshot(req, res); } };
struct LoadHeaderHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_header(req, res); } };
struct MergeReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { merge_report(req, res); } };
struct RenderPolicyHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_policy(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/hold_reservation", HoldReservationHandler{})
        .Post("/reconcile_snapshot", ReconcileSnapshotHandler{})
        .Post("/reconcile_window", ReconcileWindowHandler{})
        .Post("/export_report", ExportReportHandler{})
        .Post("/resolve_snapshot", ResolveSnapshotHandler{})
        .Post("/load_header", LoadHeaderHandler{})
        .Post("/merge_report", MergeReportHandler{})
        .Post("/render_policy", RenderPolicyHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
