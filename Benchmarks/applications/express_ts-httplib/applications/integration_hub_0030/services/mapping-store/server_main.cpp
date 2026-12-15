#include <cstdlib>
#include "httplib.h"

void map_field(const httplib::Request &, httplib::Response &);
void format_webhook(const httplib::Request &, httplib::Response &);
void fetch_receipt(const httplib::Request &, httplib::Response &);
void load_snapshot(const httplib::Request &, httplib::Response &);
void reconcile_record(const httplib::Request &, httplib::Response &);
void enrich_webhook(const httplib::Request &, httplib::Response &);
void format_connector(const httplib::Request &, httplib::Response &);

struct MapFieldHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { map_field(req, res); } };
struct FormatWebhookHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_webhook(req, res); } };
struct FetchReceiptHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_receipt(req, res); } };
struct LoadSnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_snapshot(req, res); } };
struct ReconcileRecordHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_record(req, res); } };
struct EnrichWebhookHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_webhook(req, res); } };
struct FormatConnectorHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_connector(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/map_field", MapFieldHandler{})
        .Post("/format_webhook", FormatWebhookHandler{})
        .Post("/fetch_receipt", FetchReceiptHandler{})
        .Post("/load_snapshot", LoadSnapshotHandler{})
        .Post("/reconcile_record", ReconcileRecordHandler{})
        .Post("/enrich_webhook", EnrichWebhookHandler{})
        .Post("/format_connector/(.+)", FormatConnectorHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
