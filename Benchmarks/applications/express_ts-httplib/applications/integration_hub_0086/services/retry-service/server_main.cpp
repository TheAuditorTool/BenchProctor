#include <cstdlib>
#include "httplib.h"

void queue_retry(const httplib::Request &, httplib::Response &);
void build_summary(const httplib::Request &, httplib::Response &);
void normalize_batch(const httplib::Request &, httplib::Response &);
void render_snapshot(const httplib::Request &, httplib::Response &);
void verify_digest(const httplib::Request &, httplib::Response &);
void enrich_profile(const httplib::Request &, httplib::Response &);
void reconcile_digest(const httplib::Request &, httplib::Response &);

struct QueueRetryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { queue_retry(req, res); } };
struct BuildSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_summary(req, res); } };
struct NormalizeBatchHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_batch(req, res); } };
struct RenderSnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_snapshot(req, res); } };
struct VerifyDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_digest(req, res); } };
struct EnrichProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_profile(req, res); } };
struct ReconcileDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_digest(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/queue_retry", QueueRetryHandler{})
        .Post("/build_summary", BuildSummaryHandler{})
        .Post("/normalize_batch", NormalizeBatchHandler{})
        .Post("/render_snapshot", RenderSnapshotHandler{})
        .Post("/verify_digest", VerifyDigestHandler{})
        .Post("/enrich_profile", EnrichProfileHandler{})
        .Post("/reconcile_digest", ReconcileDigestHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
