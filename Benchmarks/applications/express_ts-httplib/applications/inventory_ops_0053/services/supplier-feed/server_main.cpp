#include <cstdlib>
#include "httplib.h"

void pull_supplier_feed(const httplib::Request &, httplib::Response &);
void verify_record(const httplib::Request &, httplib::Response &);
void resolve_window(const httplib::Request &, httplib::Response &);
void archive_policy(const httplib::Request &, httplib::Response &);
void compact_reservation(const httplib::Request &, httplib::Response &);
void verify_stock(const httplib::Request &, httplib::Response &);
void audit_header(const httplib::Request &, httplib::Response &);
void archive_schedule(const httplib::Request &, httplib::Response &);

struct PullSupplierFeedHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { pull_supplier_feed(req, res); } };
struct VerifyRecordHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_record(req, res); } };
struct ResolveWindowHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { resolve_window(req, res); } };
struct ArchivePolicyHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_policy(req, res); } };
struct CompactReservationHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { compact_reservation(req, res); } };
struct VerifyStockHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_stock(req, res); } };
struct AuditHeaderHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_header(req, res); } };
struct ArchiveScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_schedule(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/pull_supplier_feed", PullSupplierFeedHandler{})
        .Post("/verify_record", VerifyRecordHandler{})
        .Post("/resolve_window", ResolveWindowHandler{})
        .Post("/archive_policy", ArchivePolicyHandler{})
        .Post("/compact_reservation", CompactReservationHandler{})
        .Post("/verify_stock", VerifyStockHandler{})
        .Post("/audit_header", AuditHeaderHandler{})
        .Post("/archive_schedule", ArchiveScheduleHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
