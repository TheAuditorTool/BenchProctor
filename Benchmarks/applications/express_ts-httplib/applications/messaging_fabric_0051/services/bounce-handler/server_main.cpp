#include <cstdlib>
#include "httplib.h"

void record_bounce(const httplib::Request &, httplib::Response &);
void prune_digest(const httplib::Request &, httplib::Response &);
void compact_summary(const httplib::Request &, httplib::Response &);
void normalize_threshold(const httplib::Request &, httplib::Response &);
void rotate_digest(const httplib::Request &, httplib::Response &);
void build_delivery(const httplib::Request &, httplib::Response &);
void summarize_batch(const httplib::Request &, httplib::Response &);
void fetch_index(const httplib::Request &, httplib::Response &);

struct RecordBounceHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { record_bounce(req, res); } };
struct PruneDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_digest(req, res); } };
struct CompactSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { compact_summary(req, res); } };
struct NormalizeThresholdHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_threshold(req, res); } };
struct RotateDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { rotate_digest(req, res); } };
struct BuildDeliveryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_delivery(req, res); } };
struct SummarizeBatchHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_batch(req, res); } };
struct FetchIndexHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_index(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/record_bounce", RecordBounceHandler{})
        .Post("/prune_digest", PruneDigestHandler{})
        .Post("/compact_summary", CompactSummaryHandler{})
        .Post("/normalize_threshold", NormalizeThresholdHandler{})
        .Post("/rotate_digest", RotateDigestHandler{})
        .Post("/build_delivery", BuildDeliveryHandler{})
        .Post("/summarize_batch", SummarizeBatchHandler{})
        .Post("/fetch_index", FetchIndexHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
