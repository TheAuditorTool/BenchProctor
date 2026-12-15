#include <cstdlib>
#include "httplib.h"

void store_attachment(const httplib::Request &, httplib::Response &);
void format_ledger(const httplib::Request &, httplib::Response &);
void format_bundle(const httplib::Request &, httplib::Response &);
void collect_policy(const httplib::Request &, httplib::Response &);
void archive_ledger(const httplib::Request &, httplib::Response &);
void collect_header(const httplib::Request &, httplib::Response &);
void annotate_header(const httplib::Request &, httplib::Response &);
void archive_digest(const httplib::Request &, httplib::Response &);

struct StoreAttachmentHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { store_attachment(req, res); } };
struct FormatLedgerHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_ledger(req, res); } };
struct FormatBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_bundle(req, res); } };
struct CollectPolicyHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_policy(req, res); } };
struct ArchiveLedgerHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_ledger(req, res); } };
struct CollectHeaderHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_header(req, res); } };
struct AnnotateHeaderHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_header(req, res); } };
struct ArchiveDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_digest(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/store_attachment", StoreAttachmentHandler{})
        .Post("/format_ledger", FormatLedgerHandler{})
        .Post("/format_bundle", FormatBundleHandler{})
        .Post("/collect_policy", CollectPolicyHandler{})
        .Post("/archive_ledger", ArchiveLedgerHandler{})
        .Post("/collect_header", CollectHeaderHandler{})
        .Post("/annotate_header", AnnotateHeaderHandler{})
        .Post("/archive_digest", ArchiveDigestHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
