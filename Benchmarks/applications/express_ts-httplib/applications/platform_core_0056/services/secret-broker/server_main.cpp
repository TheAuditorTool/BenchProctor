#include <cstdlib>
#include "httplib.h"

void fetch_secret(const httplib::Request &, httplib::Response &);
void render_threshold(const httplib::Request &, httplib::Response &);
void enrich_digest(const httplib::Request &, httplib::Response &);
void merge_threshold(const httplib::Request &, httplib::Response &);
void summarize_bundle(const httplib::Request &, httplib::Response &);
void normalize_checkpoint(const httplib::Request &, httplib::Response &);
void format_snapshot(const httplib::Request &, httplib::Response &);

struct FetchSecretHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_secret(req, res); } };
struct RenderThresholdHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_threshold(req, res); } };
struct EnrichDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_digest(req, res); } };
struct MergeThresholdHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { merge_threshold(req, res); } };
struct SummarizeBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_bundle(req, res); } };
struct NormalizeCheckpointHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_checkpoint(req, res); } };
struct FormatSnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_snapshot(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/fetch_secret", FetchSecretHandler{})
        .Post("/render_threshold", RenderThresholdHandler{})
        .Post("/enrich_digest", EnrichDigestHandler{})
        .Post("/merge_threshold", MergeThresholdHandler{})
        .Post("/summarize_bundle", SummarizeBundleHandler{})
        .Post("/normalize_checkpoint", NormalizeCheckpointHandler{})
        .Post("/format_snapshot", FormatSnapshotHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
