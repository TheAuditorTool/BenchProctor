#include <cstdlib>
#include "httplib.h"

void run_conversion(const httplib::Request &, httplib::Response &);
void compact_signature(const httplib::Request &, httplib::Response &);
void normalize_header(const httplib::Request &, httplib::Response &);
void validate_signature(const httplib::Request &, httplib::Response &);
void format_snapshot(const httplib::Request &, httplib::Response &);
void rotate_signature(const httplib::Request &, httplib::Response &);
void format_ledger(const httplib::Request &, httplib::Response &);

struct RunConversionHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { run_conversion(req, res); } };
struct CompactSignatureHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { compact_signature(req, res); } };
struct NormalizeHeaderHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_header(req, res); } };
struct ValidateSignatureHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { validate_signature(req, res); } };
struct FormatSnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_snapshot(req, res); } };
struct RotateSignatureHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { rotate_signature(req, res); } };
struct FormatLedgerHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_ledger(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/run_conversion", RunConversionHandler{})
        .Post("/compact_signature", CompactSignatureHandler{})
        .Post("/normalize_header", NormalizeHeaderHandler{})
        .Post("/validate_signature", ValidateSignatureHandler{})
        .Post("/format_snapshot", FormatSnapshotHandler{})
        .Post("/rotate_signature", RotateSignatureHandler{})
        .Post("/format_ledger", FormatLedgerHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
