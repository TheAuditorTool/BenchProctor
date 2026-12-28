#include <cstdlib>
#include "httplib.h"

void query_dashboard(const httplib::Request &, httplib::Response &);
void summarize_roster(const httplib::Request &, httplib::Response &);
void rotate_threshold(const httplib::Request &, httplib::Response &);
void load_receipt(const httplib::Request &, httplib::Response &);
void normalize_header(const httplib::Request &, httplib::Response &);
void resolve_digest(const httplib::Request &, httplib::Response &);
void format_trace(const httplib::Request &, httplib::Response &);
void prune_summary(const httplib::Request &, httplib::Response &);

struct QueryDashboardHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { query_dashboard(req, res); } };
struct SummarizeRosterHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_roster(req, res); } };
struct RotateThresholdHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { rotate_threshold(req, res); } };
struct LoadReceiptHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_receipt(req, res); } };
struct NormalizeHeaderHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_header(req, res); } };
struct ResolveDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { resolve_digest(req, res); } };
struct FormatTraceHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_trace(req, res); } };
struct PruneSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_summary(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/query_dashboard", QueryDashboardHandler{})
        .Post("/summarize_roster", SummarizeRosterHandler{})
        .Post("/rotate_threshold", RotateThresholdHandler{})
        .Post("/load_receipt", LoadReceiptHandler{})
        .Post("/normalize_header", NormalizeHeaderHandler{})
        .Post("/resolve_digest", ResolveDigestHandler{})
        .Post("/format_trace", FormatTraceHandler{})
        .Post("/prune_summary", PruneSummaryHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
