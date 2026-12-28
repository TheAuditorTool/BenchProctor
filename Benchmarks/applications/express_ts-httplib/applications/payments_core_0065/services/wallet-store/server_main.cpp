#include <cstdlib>
#include "httplib.h"

void credit_wallet(const httplib::Request &, httplib::Response &);
void render_manifest(const httplib::Request &, httplib::Response &);
void verify_manifest(const httplib::Request &, httplib::Response &);
void build_header(const httplib::Request &, httplib::Response &);
void export_threshold(const httplib::Request &, httplib::Response &);
void format_mandate(const httplib::Request &, httplib::Response &);
void resolve_checkpoint(const httplib::Request &, httplib::Response &);
void fetch_mandate(const httplib::Request &, httplib::Response &);

struct CreditWalletHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { credit_wallet(req, res); } };
struct RenderManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_manifest(req, res); } };
struct VerifyManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_manifest(req, res); } };
struct BuildHeaderHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_header(req, res); } };
struct ExportThresholdHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_threshold(req, res); } };
struct FormatMandateHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_mandate(req, res); } };
struct ResolveCheckpointHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { resolve_checkpoint(req, res); } };
struct FetchMandateHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_mandate(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/credit_wallet", CreditWalletHandler{})
        .Post("/render_manifest", RenderManifestHandler{})
        .Post("/verify_manifest", VerifyManifestHandler{})
        .Post("/build_header", BuildHeaderHandler{})
        .Post("/export_threshold", ExportThresholdHandler{})
        .Post("/format_mandate", FormatMandateHandler{})
        .Post("/resolve_checkpoint", ResolveCheckpointHandler{})
        .Post("/fetch_mandate", FetchMandateHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
