#include <cstdlib>
#include "httplib.h"

void update_profile(const httplib::Request &, httplib::Response &);
void audit_window(const httplib::Request &, httplib::Response &);
void resolve_report(const httplib::Request &, httplib::Response &);
void annotate_profile(const httplib::Request &, httplib::Response &);
void archive_summary(const httplib::Request &, httplib::Response &);
void collect_token(const httplib::Request &, httplib::Response &);
void verify_report(const httplib::Request &, httplib::Response &);
void prune_digest(const httplib::Request &, httplib::Response &);

struct UpdateProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { update_profile(req, res); } };
struct AuditWindowHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_window(req, res); } };
struct ResolveReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { resolve_report(req, res); } };
struct AnnotateProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_profile(req, res); } };
struct ArchiveSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_summary(req, res); } };
struct CollectTokenHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_token(req, res); } };
struct VerifyReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_report(req, res); } };
struct PruneDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_digest(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/update_profile", UpdateProfileHandler{})
        .Post("/audit_window/(.+)", AuditWindowHandler{})
        .Post("/resolve_report", ResolveReportHandler{})
        .Post("/annotate_profile", AnnotateProfileHandler{})
        .Post("/archive_summary", ArchiveSummaryHandler{})
        .Post("/collect_token", CollectTokenHandler{})
        .Post("/verify_report", VerifyReportHandler{})
        .Post("/prune_digest", PruneDigestHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
