#include <cstdlib>
#include "httplib.h"

void append_audit(const httplib::Request &, httplib::Response &);
void validate_digest(const httplib::Request &, httplib::Response &);
void reconcile_secret(const httplib::Request &, httplib::Response &);
void verify_receipt(const httplib::Request &, httplib::Response &);
void summarize_snapshot(const httplib::Request &, httplib::Response &);
void annotate_profile(const httplib::Request &, httplib::Response &);
void annotate_quota(const httplib::Request &, httplib::Response &);

struct AppendAuditHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { append_audit(req, res); } };
struct ValidateDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { validate_digest(req, res); } };
struct ReconcileSecretHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_secret(req, res); } };
struct VerifyReceiptHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_receipt(req, res); } };
struct SummarizeSnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_snapshot(req, res); } };
struct AnnotateProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_profile(req, res); } };
struct AnnotateQuotaHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_quota(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/append_audit", AppendAuditHandler{})
        .Post("/validate_digest", ValidateDigestHandler{})
        .Post("/reconcile_secret", ReconcileSecretHandler{})
        .Post("/verify_receipt", VerifyReceiptHandler{})
        .Post("/summarize_snapshot", SummarizeSnapshotHandler{})
        .Post("/annotate_profile", AnnotateProfileHandler{})
        .Post("/annotate_quota", AnnotateQuotaHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
