#include <cstdlib>
#include "httplib.h"

void edit_document(const httplib::Request &, httplib::Response &);
void normalize_ledger(const httplib::Request &, httplib::Response &);
void export_window(const httplib::Request &, httplib::Response &);
void resolve_membership(const httplib::Request &, httplib::Response &);
void publish_roster(const httplib::Request &, httplib::Response &);
void enrich_bundle(const httplib::Request &, httplib::Response &);
void enrich_header(const httplib::Request &, httplib::Response &);
void render_digest(const httplib::Request &, httplib::Response &);

struct EditDocumentHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { edit_document(req, res); } };
struct NormalizeLedgerHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_ledger(req, res); } };
struct ExportWindowHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_window(req, res); } };
struct ResolveMembershipHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { resolve_membership(req, res); } };
struct PublishRosterHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { publish_roster(req, res); } };
struct EnrichBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_bundle(req, res); } };
struct EnrichHeaderHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_header(req, res); } };
struct RenderDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_digest(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/edit_document", EditDocumentHandler{})
        .Post("/normalize_ledger", NormalizeLedgerHandler{})
        .Post("/export_window", ExportWindowHandler{})
        .Post("/resolve_membership", ResolveMembershipHandler{})
        .Post("/publish_roster", PublishRosterHandler{})
        .Post("/enrich_bundle", EnrichBundleHandler{})
        .Post("/enrich_header", EnrichHeaderHandler{})
        .Post("/render_digest", RenderDigestHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
