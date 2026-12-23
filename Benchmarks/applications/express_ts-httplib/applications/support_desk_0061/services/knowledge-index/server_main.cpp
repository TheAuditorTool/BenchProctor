#include <cstdlib>
#include "httplib.h"

void search_knowledge(const httplib::Request &, httplib::Response &);
void archive_ledger(const httplib::Request &, httplib::Response &);
void publish_escalation(const httplib::Request &, httplib::Response &);
void validate_schedule(const httplib::Request &, httplib::Response &);
void fetch_summary(const httplib::Request &, httplib::Response &);
void collect_ledger(const httplib::Request &, httplib::Response &);
void enrich_manifest(const httplib::Request &, httplib::Response &);
void normalize_manifest(const httplib::Request &, httplib::Response &);

struct SearchKnowledgeHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { search_knowledge(req, res); } };
struct ArchiveLedgerHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_ledger(req, res); } };
struct PublishEscalationHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { publish_escalation(req, res); } };
struct ValidateScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { validate_schedule(req, res); } };
struct FetchSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_summary(req, res); } };
struct CollectLedgerHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_ledger(req, res); } };
struct EnrichManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_manifest(req, res); } };
struct NormalizeManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_manifest(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/search_knowledge", SearchKnowledgeHandler{})
        .Post("/archive_ledger", ArchiveLedgerHandler{})
        .Post("/publish_escalation", PublishEscalationHandler{})
        .Post("/validate_schedule", ValidateScheduleHandler{})
        .Post("/fetch_summary", FetchSummaryHandler{})
        .Post("/collect_ledger", CollectLedgerHandler{})
        .Post("/enrich_manifest", EnrichManifestHandler{})
        .Post("/normalize_manifest", NormalizeManifestHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
