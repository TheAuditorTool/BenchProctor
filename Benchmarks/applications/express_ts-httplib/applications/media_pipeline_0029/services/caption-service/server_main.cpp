#include <cstdlib>
#include "httplib.h"

void extract_caption(const httplib::Request &, httplib::Response &);
void compact_bundle(const httplib::Request &, httplib::Response &);
void archive_policy(const httplib::Request &, httplib::Response &);
void compact_config(const httplib::Request &, httplib::Response &);
void enrich_digest(const httplib::Request &, httplib::Response &);
void resolve_manifest(const httplib::Request &, httplib::Response &);
void annotate_bundle(const httplib::Request &, httplib::Response &);
void audit_index(const httplib::Request &, httplib::Response &);

struct ExtractCaptionHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { extract_caption(req, res); } };
struct CompactBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { compact_bundle(req, res); } };
struct ArchivePolicyHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_policy(req, res); } };
struct CompactConfigHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { compact_config(req, res); } };
struct EnrichDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_digest(req, res); } };
struct ResolveManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { resolve_manifest(req, res); } };
struct AnnotateBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_bundle(req, res); } };
struct AuditIndexHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_index(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/extract_caption", ExtractCaptionHandler{})
        .Post("/compact_bundle", CompactBundleHandler{})
        .Post("/archive_policy", ArchivePolicyHandler{})
        .Post("/compact_config", CompactConfigHandler{})
        .Post("/enrich_digest", EnrichDigestHandler{})
        .Post("/resolve_manifest", ResolveManifestHandler{})
        .Post("/annotate_bundle", AnnotateBundleHandler{})
        .Post("/audit_index", AuditIndexHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
