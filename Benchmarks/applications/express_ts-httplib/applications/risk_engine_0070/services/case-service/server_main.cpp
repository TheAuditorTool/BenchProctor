#include <cstdlib>
#include "httplib.h"

void open_case(const httplib::Request &, httplib::Response &);
void load_threshold(const httplib::Request &, httplib::Response &);
void fetch_manifest(const httplib::Request &, httplib::Response &);
void validate_screening(const httplib::Request &, httplib::Response &);
void annotate_digest(const httplib::Request &, httplib::Response &);
void resolve_receipt(const httplib::Request &, httplib::Response &);
void verify_report(const httplib::Request &, httplib::Response &);

struct OpenCaseHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { open_case(req, res); } };
struct LoadThresholdHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_threshold(req, res); } };
struct FetchManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_manifest(req, res); } };
struct ValidateScreeningHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { validate_screening(req, res); } };
struct AnnotateDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_digest(req, res); } };
struct ResolveReceiptHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { resolve_receipt(req, res); } };
struct VerifyReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_report(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/open_case", OpenCaseHandler{})
        .Post("/load_threshold", LoadThresholdHandler{})
        .Post("/fetch_manifest", FetchManifestHandler{})
        .Post("/validate_screening", ValidateScreeningHandler{})
        .Post("/annotate_digest", AnnotateDigestHandler{})
        .Post("/resolve_receipt", ResolveReceiptHandler{})
        .Post("/verify_report", VerifyReportHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
