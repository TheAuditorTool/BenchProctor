#include <cstdlib>
#include "httplib.h"

void record_decision(const httplib::Request &, httplib::Response &);
void enrich_case(const httplib::Request &, httplib::Response &);
void build_bundle(const httplib::Request &, httplib::Response &);
void annotate_summary(const httplib::Request &, httplib::Response &);
void load_schedule(const httplib::Request &, httplib::Response &);
void fetch_header(const httplib::Request &, httplib::Response &);
void rotate_ledger(const httplib::Request &, httplib::Response &);

struct RecordDecisionHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { record_decision(req, res); } };
struct EnrichCaseHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_case(req, res); } };
struct BuildBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_bundle(req, res); } };
struct AnnotateSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_summary(req, res); } };
struct LoadScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_schedule(req, res); } };
struct FetchHeaderHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_header(req, res); } };
struct RotateLedgerHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { rotate_ledger(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/record_decision", RecordDecisionHandler{})
        .Post("/enrich_case", EnrichCaseHandler{})
        .Post("/build_bundle", BuildBundleHandler{})
        .Post("/annotate_summary", AnnotateSummaryHandler{})
        .Post("/load_schedule", LoadScheduleHandler{})
        .Post("/fetch_header", FetchHeaderHandler{})
        .Post("/rotate_ledger", RotateLedgerHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
