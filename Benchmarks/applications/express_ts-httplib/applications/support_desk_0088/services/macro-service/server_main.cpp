#include <cstdlib>
#include "httplib.h"

void apply_macro(const httplib::Request &, httplib::Response &);
void build_escalation(const httplib::Request &, httplib::Response &);
void export_checkpoint(const httplib::Request &, httplib::Response &);
void enrich_manifest(const httplib::Request &, httplib::Response &);
void prune_index(const httplib::Request &, httplib::Response &);
void merge_ticket(const httplib::Request &, httplib::Response &);
void archive_summary(const httplib::Request &, httplib::Response &);

struct ApplyMacroHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { apply_macro(req, res); } };
struct BuildEscalationHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_escalation(req, res); } };
struct ExportCheckpointHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_checkpoint(req, res); } };
struct EnrichManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_manifest(req, res); } };
struct PruneIndexHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_index(req, res); } };
struct MergeTicketHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { merge_ticket(req, res); } };
struct ArchiveSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_summary(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/apply_macro", ApplyMacroHandler{})
        .Post("/build_escalation", BuildEscalationHandler{})
        .Post("/export_checkpoint", ExportCheckpointHandler{})
        .Post("/enrich_manifest", EnrichManifestHandler{})
        .Post("/prune_index", PruneIndexHandler{})
        .Post("/merge_ticket", MergeTicketHandler{})
        .Post("/archive_summary", ArchiveSummaryHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
