#include <cstdlib>
#include "httplib.h"

void fetch_secret(const httplib::Request &, httplib::Response &);
void export_roster(const httplib::Request &, httplib::Response &);
void audit_batch(const httplib::Request &, httplib::Response &);
void format_report(const httplib::Request &, httplib::Response &);
void verify_manifest(const httplib::Request &, httplib::Response &);
void validate_report(const httplib::Request &, httplib::Response &);
void render_roster(const httplib::Request &, httplib::Response &);

struct FetchSecretHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_secret(req, res); } };
struct ExportRosterHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_roster(req, res); } };
struct AuditBatchHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_batch(req, res); } };
struct FormatReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_report(req, res); } };
struct VerifyManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_manifest(req, res); } };
struct ValidateReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { validate_report(req, res); } };
struct RenderRosterHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_roster(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/fetch_secret", FetchSecretHandler{})
        .Post("/export_roster", ExportRosterHandler{})
        .Post("/audit_batch", AuditBatchHandler{})
        .Post("/format_report", FormatReportHandler{})
        .Post("/verify_manifest", VerifyManifestHandler{})
        .Post("/validate_report", ValidateReportHandler{})
        .Post("/render_roster", RenderRosterHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
