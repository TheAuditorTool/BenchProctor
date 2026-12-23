#include <cstdlib>
#include "httplib.h"

void provision_tenant(const httplib::Request &, httplib::Response &);
void load_profile(const httplib::Request &, httplib::Response &);
void summarize_ledger(const httplib::Request &, httplib::Response &);
void audit_report(const httplib::Request &, httplib::Response &);
void build_index(const httplib::Request &, httplib::Response &);
void audit_tenant(const httplib::Request &, httplib::Response &);
void verify_batch(const httplib::Request &, httplib::Response &);
void validate_bundle(const httplib::Request &, httplib::Response &);

struct ProvisionTenantHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { provision_tenant(req, res); } };
struct LoadProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_profile(req, res); } };
struct SummarizeLedgerHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_ledger(req, res); } };
struct AuditReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_report(req, res); } };
struct BuildIndexHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_index(req, res); } };
struct AuditTenantHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_tenant(req, res); } };
struct VerifyBatchHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_batch(req, res); } };
struct ValidateBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { validate_bundle(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/provision_tenant", ProvisionTenantHandler{})
        .Post("/load_profile", LoadProfileHandler{})
        .Post("/summarize_ledger", SummarizeLedgerHandler{})
        .Post("/audit_report", AuditReportHandler{})
        .Post("/build_index", BuildIndexHandler{})
        .Post("/audit_tenant", AuditTenantHandler{})
        .Post("/verify_batch", VerifyBatchHandler{})
        .Post("/validate_bundle", ValidateBundleHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
