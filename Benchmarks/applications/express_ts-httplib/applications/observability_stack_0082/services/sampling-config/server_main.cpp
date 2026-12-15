#include <cstdlib>
#include "httplib.h"

void configure_sample(const httplib::Request &, httplib::Response &);
void fetch_manifest(const httplib::Request &, httplib::Response &);
void archive_bundle(const httplib::Request &, httplib::Response &);
void build_header(const httplib::Request &, httplib::Response &);
void annotate_policy(const httplib::Request &, httplib::Response &);
void build_trace(const httplib::Request &, httplib::Response &);
void rotate_summary(const httplib::Request &, httplib::Response &);

struct ConfigureSampleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { configure_sample(req, res); } };
struct FetchManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_manifest(req, res); } };
struct ArchiveBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_bundle(req, res); } };
struct BuildHeaderHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_header(req, res); } };
struct AnnotatePolicyHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_policy(req, res); } };
struct BuildTraceHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_trace(req, res); } };
struct RotateSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { rotate_summary(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/configure_sample", ConfigureSampleHandler{})
        .Post("/fetch_manifest", FetchManifestHandler{})
        .Post("/archive_bundle", ArchiveBundleHandler{})
        .Post("/build_header", BuildHeaderHandler{})
        .Post("/annotate_policy", AnnotatePolicyHandler{})
        .Post("/build_trace", BuildTraceHandler{})
        .Post("/rotate_summary", RotateSummaryHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
