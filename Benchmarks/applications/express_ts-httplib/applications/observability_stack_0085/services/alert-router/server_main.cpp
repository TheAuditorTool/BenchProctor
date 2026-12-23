#include <cstdlib>
#include "httplib.h"

void route_alert(const httplib::Request &, httplib::Response &);
void prune_trace(const httplib::Request &, httplib::Response &);
void compact_config(const httplib::Request &, httplib::Response &);
void reconcile_snapshot(const httplib::Request &, httplib::Response &);
void annotate_profile(const httplib::Request &, httplib::Response &);
void load_manifest(const httplib::Request &, httplib::Response &);
void export_threshold(const httplib::Request &, httplib::Response &);
void collect_threshold(const httplib::Request &, httplib::Response &);

struct RouteAlertHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { route_alert(req, res); } };
struct PruneTraceHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_trace(req, res); } };
struct CompactConfigHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { compact_config(req, res); } };
struct ReconcileSnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_snapshot(req, res); } };
struct AnnotateProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_profile(req, res); } };
struct LoadManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_manifest(req, res); } };
struct ExportThresholdHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_threshold(req, res); } };
struct CollectThresholdHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_threshold(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/route_alert", RouteAlertHandler{})
        .Post("/prune_trace", PruneTraceHandler{})
        .Post("/compact_config", CompactConfigHandler{})
        .Post("/reconcile_snapshot", ReconcileSnapshotHandler{})
        .Post("/annotate_profile", AnnotateProfileHandler{})
        .Post("/load_manifest", LoadManifestHandler{})
        .Post("/export_threshold", ExportThresholdHandler{})
        .Post("/collect_threshold", CollectThresholdHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
