#include <cstdlib>
#include "httplib.h"

void update_profile(const httplib::Request &, httplib::Response &);
void annotate_policy(const httplib::Request &, httplib::Response &);
void publish_report(const httplib::Request &, httplib::Response &);
void collect_manifest(const httplib::Request &, httplib::Response &);
void compact_batch(const httplib::Request &, httplib::Response &);
void archive_manifest(const httplib::Request &, httplib::Response &);
void compact_index(const httplib::Request &, httplib::Response &);

struct UpdateProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { update_profile(req, res); } };
struct AnnotatePolicyHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_policy(req, res); } };
struct PublishReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { publish_report(req, res); } };
struct CollectManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_manifest(req, res); } };
struct CompactBatchHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { compact_batch(req, res); } };
struct ArchiveManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_manifest(req, res); } };
struct CompactIndexHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { compact_index(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/update_profile", UpdateProfileHandler{})
        .Post("/annotate_policy", AnnotatePolicyHandler{})
        .Post("/publish_report", PublishReportHandler{})
        .Post("/collect_manifest", CollectManifestHandler{})
        .Post("/compact_batch", CompactBatchHandler{})
        .Post("/archive_manifest", ArchiveManifestHandler{})
        .Post("/compact_index", CompactIndexHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
