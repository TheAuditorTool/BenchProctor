#include <cstdlib>
#include "httplib.h"

void submit_invoice(const httplib::Request &, httplib::Response &);
void compact_profile(const httplib::Request &, httplib::Response &);
void archive_ledger(const httplib::Request &, httplib::Response &);
void export_threshold(const httplib::Request &, httplib::Response &);
void annotate_summary(const httplib::Request &, httplib::Response &);
void rotate_index(const httplib::Request &, httplib::Response &);
void render_bundle(const httplib::Request &, httplib::Response &);

struct SubmitInvoiceHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { submit_invoice(req, res); } };
struct CompactProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { compact_profile(req, res); } };
struct ArchiveLedgerHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_ledger(req, res); } };
struct ExportThresholdHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_threshold(req, res); } };
struct AnnotateSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_summary(req, res); } };
struct RotateIndexHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { rotate_index(req, res); } };
struct RenderBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_bundle(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/submit_invoice", SubmitInvoiceHandler{})
        .Post("/compact_profile", CompactProfileHandler{})
        .Post("/archive_ledger", ArchiveLedgerHandler{})
        .Post("/export_threshold", ExportThresholdHandler{})
        .Post("/annotate_summary", AnnotateSummaryHandler{})
        .Post("/rotate_index", RotateIndexHandler{})
        .Post("/render_bundle", RenderBundleHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
