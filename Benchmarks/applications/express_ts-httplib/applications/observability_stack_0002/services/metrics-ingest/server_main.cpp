#include <cstdlib>
#include "httplib.h"

void ingest_metric(const httplib::Request &, httplib::Response &);
void fetch_policy(const httplib::Request &, httplib::Response &);
void validate_threshold(const httplib::Request &, httplib::Response &);
void format_receipt(const httplib::Request &, httplib::Response &);
void enrich_config(const httplib::Request &, httplib::Response &);
void archive_index(const httplib::Request &, httplib::Response &);
void normalize_digest(const httplib::Request &, httplib::Response &);

struct IngestMetricHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { ingest_metric(req, res); } };
struct FetchPolicyHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_policy(req, res); } };
struct ValidateThresholdHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { validate_threshold(req, res); } };
struct FormatReceiptHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_receipt(req, res); } };
struct EnrichConfigHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_config(req, res); } };
struct ArchiveIndexHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_index(req, res); } };
struct NormalizeDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_digest(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/ingest_metric", IngestMetricHandler{})
        .Post("/fetch_policy", FetchPolicyHandler{})
        .Post("/validate_threshold", ValidateThresholdHandler{})
        .Post("/format_receipt", FormatReceiptHandler{})
        .Post("/enrich_config", EnrichConfigHandler{})
        .Post("/archive_index", ArchiveIndexHandler{})
        .Post("/normalize_digest", NormalizeDigestHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
