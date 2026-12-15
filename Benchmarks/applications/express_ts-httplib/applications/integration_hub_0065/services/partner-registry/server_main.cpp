#include <cstdlib>
#include "httplib.h"

void register_partner(const httplib::Request &, httplib::Response &);
void normalize_batch(const httplib::Request &, httplib::Response &);
void enrich_manifest(const httplib::Request &, httplib::Response &);
void audit_connector(const httplib::Request &, httplib::Response &);
void render_snapshot(const httplib::Request &, httplib::Response &);
void collect_schedule(const httplib::Request &, httplib::Response &);
void fetch_receipt(const httplib::Request &, httplib::Response &);
void reconcile_header(const httplib::Request &, httplib::Response &);

struct RegisterPartnerHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { register_partner(req, res); } };
struct NormalizeBatchHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_batch(req, res); } };
struct EnrichManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_manifest(req, res); } };
struct AuditConnectorHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_connector(req, res); } };
struct RenderSnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_snapshot(req, res); } };
struct CollectScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_schedule(req, res); } };
struct FetchReceiptHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_receipt(req, res); } };
struct ReconcileHeaderHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_header(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/register_partner", RegisterPartnerHandler{})
        .Post("/normalize_batch", NormalizeBatchHandler{})
        .Post("/enrich_manifest", EnrichManifestHandler{})
        .Post("/audit_connector", AuditConnectorHandler{})
        .Post("/render_snapshot", RenderSnapshotHandler{})
        .Post("/collect_schedule", CollectScheduleHandler{})
        .Post("/fetch_receipt", FetchReceiptHandler{})
        .Post("/reconcile_header", ReconcileHeaderHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
