#include <cstdlib>
#include "httplib.h"

void poll_tracking(const httplib::Request &, httplib::Response &);
void audit_digest(const httplib::Request &, httplib::Response &);
void normalize_bundle(const httplib::Request &, httplib::Response &);
void annotate_profile(const httplib::Request &, httplib::Response &);
void validate_threshold(const httplib::Request &, httplib::Response &);
void enrich_index(const httplib::Request &, httplib::Response &);
void summarize_label(const httplib::Request &, httplib::Response &);
void render_receipt(const httplib::Request &, httplib::Response &);

struct PollTrackingHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { poll_tracking(req, res); } };
struct AuditDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_digest(req, res); } };
struct NormalizeBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_bundle(req, res); } };
struct AnnotateProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_profile(req, res); } };
struct ValidateThresholdHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { validate_threshold(req, res); } };
struct EnrichIndexHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_index(req, res); } };
struct SummarizeLabelHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_label(req, res); } };
struct RenderReceiptHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_receipt(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/poll_tracking", PollTrackingHandler{})
        .Post("/audit_digest", AuditDigestHandler{})
        .Post("/normalize_bundle", NormalizeBundleHandler{})
        .Post("/annotate_profile", AnnotateProfileHandler{})
        .Post("/validate_threshold", ValidateThresholdHandler{})
        .Post("/enrich_index", EnrichIndexHandler{})
        .Post("/summarize_label", SummarizeLabelHandler{})
        .Post("/render_receipt", RenderReceiptHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
