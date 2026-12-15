#include <cstdlib>
#include "httplib.h"

void enforce_quota(const httplib::Request &, httplib::Response &);
void build_schedule(const httplib::Request &, httplib::Response &);
void rotate_header(const httplib::Request &, httplib::Response &);
void render_ledger(const httplib::Request &, httplib::Response &);
void export_secret(const httplib::Request &, httplib::Response &);
void enrich_tenant(const httplib::Request &, httplib::Response &);
void audit_batch(const httplib::Request &, httplib::Response &);
void reconcile_quota(const httplib::Request &, httplib::Response &);

struct EnforceQuotaHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enforce_quota(req, res); } };
struct BuildScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_schedule(req, res); } };
struct RotateHeaderHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { rotate_header(req, res); } };
struct RenderLedgerHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_ledger(req, res); } };
struct ExportSecretHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_secret(req, res); } };
struct EnrichTenantHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_tenant(req, res); } };
struct AuditBatchHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_batch(req, res); } };
struct ReconcileQuotaHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_quota(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/enforce_quota", EnforceQuotaHandler{})
        .Post("/build_schedule", BuildScheduleHandler{})
        .Post("/rotate_header", RotateHeaderHandler{})
        .Post("/render_ledger", RenderLedgerHandler{})
        .Post("/export_secret", ExportSecretHandler{})
        .Post("/enrich_tenant", EnrichTenantHandler{})
        .Post("/audit_batch", AuditBatchHandler{})
        .Post("/reconcile_quota", ReconcileQuotaHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
