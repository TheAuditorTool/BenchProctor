#include <cstdlib>
#include "httplib.h"

void post_ledger_entry(const httplib::Request &, httplib::Response &);
void annotate_record(const httplib::Request &, httplib::Response &);
void prune_batch(const httplib::Request &, httplib::Response &);
void archive_profile(const httplib::Request &, httplib::Response &);
void collect_statement(const httplib::Request &, httplib::Response &);
void reconcile_profile(const httplib::Request &, httplib::Response &);
void verify_charge(const httplib::Request &, httplib::Response &);

struct PostLedgerEntryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { post_ledger_entry(req, res); } };
struct AnnotateRecordHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_record(req, res); } };
struct PruneBatchHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_batch(req, res); } };
struct ArchiveProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_profile(req, res); } };
struct CollectStatementHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_statement(req, res); } };
struct ReconcileProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_profile(req, res); } };
struct VerifyChargeHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_charge(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/post_ledger_entry", PostLedgerEntryHandler{})
        .Post("/annotate_record", AnnotateRecordHandler{})
        .Post("/prune_batch", PruneBatchHandler{})
        .Post("/archive_profile", ArchiveProfileHandler{})
        .Post("/collect_statement", CollectStatementHandler{})
        .Post("/reconcile_profile", ReconcileProfileHandler{})
        .Post("/verify_charge", VerifyChargeHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
