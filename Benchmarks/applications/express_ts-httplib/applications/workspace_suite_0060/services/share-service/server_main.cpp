#include <cstdlib>
#include "httplib.h"

void grant_share(const httplib::Request &, httplib::Response &);
void format_ledger(const httplib::Request &, httplib::Response &);
void enrich_digest(const httplib::Request &, httplib::Response &);
void export_config(const httplib::Request &, httplib::Response &);
void audit_checkpoint(const httplib::Request &, httplib::Response &);
void audit_report(const httplib::Request &, httplib::Response &);
void build_window(const httplib::Request &, httplib::Response &);

struct GrantShareHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { grant_share(req, res); } };
struct FormatLedgerHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_ledger(req, res); } };
struct EnrichDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_digest(req, res); } };
struct ExportConfigHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_config(req, res); } };
struct AuditCheckpointHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_checkpoint(req, res); } };
struct AuditReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_report(req, res); } };
struct BuildWindowHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_window(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/grant_share", GrantShareHandler{})
        .Post("/format_ledger", FormatLedgerHandler{})
        .Post("/enrich_digest", EnrichDigestHandler{})
        .Post("/export_config", ExportConfigHandler{})
        .Post("/audit_checkpoint", AuditCheckpointHandler{})
        .Post("/audit_report", AuditReportHandler{})
        .Post("/build_window", BuildWindowHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
