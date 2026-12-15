#include <cstdlib>
#include "httplib.h"

void run_deploy(const httplib::Request &, httplib::Response &);
void render_report(const httplib::Request &, httplib::Response &);
void audit_checkpoint(const httplib::Request &, httplib::Response &);
void export_index(const httplib::Request &, httplib::Response &);
void enrich_approval(const httplib::Request &, httplib::Response &);
void merge_digest(const httplib::Request &, httplib::Response &);
void annotate_profile(const httplib::Request &, httplib::Response &);

struct RunDeployHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { run_deploy(req, res); } };
struct RenderReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_report(req, res); } };
struct AuditCheckpointHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_checkpoint(req, res); } };
struct ExportIndexHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_index(req, res); } };
struct EnrichApprovalHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_approval(req, res); } };
struct MergeDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { merge_digest(req, res); } };
struct AnnotateProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_profile(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/run_deploy", RunDeployHandler{})
        .Post("/render_report", RenderReportHandler{})
        .Post("/audit_checkpoint", AuditCheckpointHandler{})
        .Post("/export_index", ExportIndexHandler{})
        .Post("/enrich_approval", EnrichApprovalHandler{})
        .Post("/merge_digest", MergeDigestHandler{})
        .Post("/annotate_profile", AnnotateProfileHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
