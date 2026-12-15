#include <cstdlib>
#include "httplib.h"

void run_reconciliation(const httplib::Request &, httplib::Response &);
void merge_payout(const httplib::Request &, httplib::Response &);
void load_policy(const httplib::Request &, httplib::Response &);
void audit_mandate(const httplib::Request &, httplib::Response &);
void reconcile_wallet(const httplib::Request &, httplib::Response &);
void build_schedule(const httplib::Request &, httplib::Response &);
void render_wallet(const httplib::Request &, httplib::Response &);
void archive_summary(const httplib::Request &, httplib::Response &);

struct RunReconciliationHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { run_reconciliation(req, res); } };
struct MergePayoutHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { merge_payout(req, res); } };
struct LoadPolicyHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_policy(req, res); } };
struct AuditMandateHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_mandate(req, res); } };
struct ReconcileWalletHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_wallet(req, res); } };
struct BuildScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_schedule(req, res); } };
struct RenderWalletHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_wallet(req, res); } };
struct ArchiveSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_summary(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/run_reconciliation", RunReconciliationHandler{})
        .Post("/merge_payout", MergePayoutHandler{})
        .Post("/load_policy", LoadPolicyHandler{})
        .Post("/audit_mandate", AuditMandateHandler{})
        .Post("/reconcile_wallet", ReconcileWalletHandler{})
        .Post("/build_schedule", BuildScheduleHandler{})
        .Post("/render_wallet", RenderWalletHandler{})
        .Post("/archive_summary", ArchiveSummaryHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
