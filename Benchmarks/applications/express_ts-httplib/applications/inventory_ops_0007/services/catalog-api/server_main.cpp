#include <cstdlib>
#include "httplib.h"

void lookup_sku(const httplib::Request &, httplib::Response &);
void render_policy(const httplib::Request &, httplib::Response &);
void normalize_receipt(const httplib::Request &, httplib::Response &);
void verify_record(const httplib::Request &, httplib::Response &);
void export_record(const httplib::Request &, httplib::Response &);
void fetch_roster(const httplib::Request &, httplib::Response &);
void enrich_allocation(const httplib::Request &, httplib::Response &);
void audit_batch(const httplib::Request &, httplib::Response &);

struct LookupSkuHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { lookup_sku(req, res); } };
struct RenderPolicyHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_policy(req, res); } };
struct NormalizeReceiptHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_receipt(req, res); } };
struct VerifyRecordHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_record(req, res); } };
struct ExportRecordHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_record(req, res); } };
struct FetchRosterHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_roster(req, res); } };
struct EnrichAllocationHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_allocation(req, res); } };
struct AuditBatchHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_batch(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/lookup_sku", LookupSkuHandler{})
        .Post("/render_policy", RenderPolicyHandler{})
        .Post("/normalize_receipt", NormalizeReceiptHandler{})
        .Post("/verify_record", VerifyRecordHandler{})
        .Post("/export_record", ExportRecordHandler{})
        .Post("/fetch_roster", FetchRosterHandler{})
        .Post("/enrich_allocation", EnrichAllocationHandler{})
        .Post("/audit_batch", AuditBatchHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
