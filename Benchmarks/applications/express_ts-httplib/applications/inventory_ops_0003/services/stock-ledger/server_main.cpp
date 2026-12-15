#include <cstdlib>
#include "httplib.h"

void adjust_stock(const httplib::Request &, httplib::Response &);
void summarize_schedule(const httplib::Request &, httplib::Response &);
void compact_bundle(const httplib::Request &, httplib::Response &);
void validate_config(const httplib::Request &, httplib::Response &);
void audit_roster(const httplib::Request &, httplib::Response &);
void prune_summary(const httplib::Request &, httplib::Response &);
void verify_ledger(const httplib::Request &, httplib::Response &);
void render_manifest(const httplib::Request &, httplib::Response &);

struct AdjustStockHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { adjust_stock(req, res); } };
struct SummarizeScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_schedule(req, res); } };
struct CompactBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { compact_bundle(req, res); } };
struct ValidateConfigHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { validate_config(req, res); } };
struct AuditRosterHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_roster(req, res); } };
struct PruneSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_summary(req, res); } };
struct VerifyLedgerHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_ledger(req, res); } };
struct RenderManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_manifest(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/adjust_stock", AdjustStockHandler{})
        .Post("/summarize_schedule", SummarizeScheduleHandler{})
        .Post("/compact_bundle", CompactBundleHandler{})
        .Post("/validate_config", ValidateConfigHandler{})
        .Post("/audit_roster", AuditRosterHandler{})
        .Post("/prune_summary", PruneSummaryHandler{})
        .Post("/verify_ledger", VerifyLedgerHandler{})
        .Post("/render_manifest", RenderManifestHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
