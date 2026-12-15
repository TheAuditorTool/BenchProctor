#include <cstdlib>
#include "httplib.h"

void trigger_rollback(const httplib::Request &, httplib::Response &);
void enrich_config(const httplib::Request &, httplib::Response &);
void fetch_receipt(const httplib::Request &, httplib::Response &);
void render_schedule(const httplib::Request &, httplib::Response &);
void audit_manifest(const httplib::Request &, httplib::Response &);
void format_manifest(const httplib::Request &, httplib::Response &);
void annotate_approval(const httplib::Request &, httplib::Response &);
void build_index(const httplib::Request &, httplib::Response &);

struct TriggerRollbackHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { trigger_rollback(req, res); } };
struct EnrichConfigHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_config(req, res); } };
struct FetchReceiptHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_receipt(req, res); } };
struct RenderScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_schedule(req, res); } };
struct AuditManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_manifest(req, res); } };
struct FormatManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_manifest(req, res); } };
struct AnnotateApprovalHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_approval(req, res); } };
struct BuildIndexHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_index(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/trigger_rollback", TriggerRollbackHandler{})
        .Post("/enrich_config", EnrichConfigHandler{})
        .Post("/fetch_receipt", FetchReceiptHandler{})
        .Post("/render_schedule", RenderScheduleHandler{})
        .Post("/audit_manifest", AuditManifestHandler{})
        .Post("/format_manifest", FormatManifestHandler{})
        .Post("/annotate_approval", AnnotateApprovalHandler{})
        .Post("/build_index", BuildIndexHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
