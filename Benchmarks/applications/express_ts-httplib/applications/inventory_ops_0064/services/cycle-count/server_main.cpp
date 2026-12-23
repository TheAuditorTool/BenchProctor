#include <cstdlib>
#include "httplib.h"

void run_cycle_count(const httplib::Request &, httplib::Response &);
void archive_report(const httplib::Request &, httplib::Response &);
void resolve_summary(const httplib::Request &, httplib::Response &);
void format_window(const httplib::Request &, httplib::Response &);
void audit_checkpoint(const httplib::Request &, httplib::Response &);
void enrich_allocation(const httplib::Request &, httplib::Response &);
void render_snapshot(const httplib::Request &, httplib::Response &);

struct RunCycleCountHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { run_cycle_count(req, res); } };
struct ArchiveReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_report(req, res); } };
struct ResolveSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { resolve_summary(req, res); } };
struct FormatWindowHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_window(req, res); } };
struct AuditCheckpointHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_checkpoint(req, res); } };
struct EnrichAllocationHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_allocation(req, res); } };
struct RenderSnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_snapshot(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/run_cycle_count", RunCycleCountHandler{})
        .Post("/archive_report", ArchiveReportHandler{})
        .Post("/resolve_summary", ResolveSummaryHandler{})
        .Post("/format_window", FormatWindowHandler{})
        .Post("/audit_checkpoint", AuditCheckpointHandler{})
        .Post("/enrich_allocation", EnrichAllocationHandler{})
        .Post("/render_snapshot", RenderSnapshotHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
