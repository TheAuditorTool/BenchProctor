#include <cstdlib>
#include "httplib.h"

void extract_caption(const httplib::Request &, httplib::Response &);
void prune_profile(const httplib::Request &, httplib::Response &);
void reconcile_profile(const httplib::Request &, httplib::Response &);
void rotate_schedule(const httplib::Request &, httplib::Response &);
void resolve_digest(const httplib::Request &, httplib::Response &);
void annotate_batch(const httplib::Request &, httplib::Response &);
void summarize_snapshot(const httplib::Request &, httplib::Response &);

struct ExtractCaptionHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { extract_caption(req, res); } };
struct PruneProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_profile(req, res); } };
struct ReconcileProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_profile(req, res); } };
struct RotateScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { rotate_schedule(req, res); } };
struct ResolveDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { resolve_digest(req, res); } };
struct AnnotateBatchHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_batch(req, res); } };
struct SummarizeSnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_snapshot(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/extract_caption", ExtractCaptionHandler{})
        .Post("/prune_profile", PruneProfileHandler{})
        .Post("/reconcile_profile", ReconcileProfileHandler{})
        .Post("/rotate_schedule", RotateScheduleHandler{})
        .Post("/resolve_digest/(.+)", ResolveDigestHandler{})
        .Post("/annotate_batch", AnnotateBatchHandler{})
        .Post("/summarize_snapshot", SummarizeSnapshotHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
