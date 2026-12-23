#include <cstdlib>
#include "httplib.h"

void publish_artifact(const httplib::Request &, httplib::Response &);
void enrich_checkpoint(const httplib::Request &, httplib::Response &);
void audit_bundle(const httplib::Request &, httplib::Response &);
void verify_roster(const httplib::Request &, httplib::Response &);
void merge_canary(const httplib::Request &, httplib::Response &);
void summarize_config(const httplib::Request &, httplib::Response &);
void render_ledger(const httplib::Request &, httplib::Response &);

struct PublishArtifactHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { publish_artifact(req, res); } };
struct EnrichCheckpointHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_checkpoint(req, res); } };
struct AuditBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_bundle(req, res); } };
struct VerifyRosterHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_roster(req, res); } };
struct MergeCanaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { merge_canary(req, res); } };
struct SummarizeConfigHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_config(req, res); } };
struct RenderLedgerHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_ledger(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/publish_artifact", PublishArtifactHandler{})
        .Post("/enrich_checkpoint", EnrichCheckpointHandler{})
        .Post("/audit_bundle", AuditBundleHandler{})
        .Post("/verify_roster", VerifyRosterHandler{})
        .Post("/merge_canary", MergeCanaryHandler{})
        .Post("/summarize_config", SummarizeConfigHandler{})
        .Post("/render_ledger", RenderLedgerHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
