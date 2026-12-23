#include <cstdlib>
#include "httplib.h"

void score_risk(const httplib::Request &, httplib::Response &);
void compact_receipt(const httplib::Request &, httplib::Response &);
void export_digest(const httplib::Request &, httplib::Response &);
void publish_profile(const httplib::Request &, httplib::Response &);
void normalize_threshold(const httplib::Request &, httplib::Response &);
void merge_report(const httplib::Request &, httplib::Response &);
void format_index(const httplib::Request &, httplib::Response &);

struct ScoreRiskHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { score_risk(req, res); } };
struct CompactReceiptHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { compact_receipt(req, res); } };
struct ExportDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_digest(req, res); } };
struct PublishProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { publish_profile(req, res); } };
struct NormalizeThresholdHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_threshold(req, res); } };
struct MergeReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { merge_report(req, res); } };
struct FormatIndexHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_index(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/score_risk", ScoreRiskHandler{})
        .Post("/compact_receipt", CompactReceiptHandler{})
        .Post("/export_digest", ExportDigestHandler{})
        .Post("/publish_profile", PublishProfileHandler{})
        .Post("/normalize_threshold", NormalizeThresholdHandler{})
        .Post("/merge_report", MergeReportHandler{})
        .Post("/format_index", FormatIndexHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
