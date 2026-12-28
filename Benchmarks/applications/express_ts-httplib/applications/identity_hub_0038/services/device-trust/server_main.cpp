#include <cstdlib>
#include "httplib.h"

void enroll_device(const httplib::Request &, httplib::Response &);
void audit_batch(const httplib::Request &, httplib::Response &);
void format_report(const httplib::Request &, httplib::Response &);
void reconcile_consent(const httplib::Request &, httplib::Response &);
void resolve_summary(const httplib::Request &, httplib::Response &);
void load_roster(const httplib::Request &, httplib::Response &);
void publish_receipt(const httplib::Request &, httplib::Response &);

struct EnrollDeviceHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enroll_device(req, res); } };
struct AuditBatchHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_batch(req, res); } };
struct FormatReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_report(req, res); } };
struct ReconcileConsentHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_consent(req, res); } };
struct ResolveSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { resolve_summary(req, res); } };
struct LoadRosterHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_roster(req, res); } };
struct PublishReceiptHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { publish_receipt(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/enroll_device", EnrollDeviceHandler{})
        .Post("/audit_batch", AuditBatchHandler{})
        .Post("/format_report", FormatReportHandler{})
        .Post("/reconcile_consent", ReconcileConsentHandler{})
        .Post("/resolve_summary/(.+)", ResolveSummaryHandler{})
        .Post("/load_roster", LoadRosterHandler{})
        .Post("/publish_receipt", PublishReceiptHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
