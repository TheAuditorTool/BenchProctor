#include <cstdlib>
#include "httplib.h"

void quote_price(const httplib::Request &, httplib::Response &);
void audit_config(const httplib::Request &, httplib::Response &);
void normalize_manifest(const httplib::Request &, httplib::Response &);
void render_promotion(const httplib::Request &, httplib::Response &);
void prune_schedule(const httplib::Request &, httplib::Response &);
void reconcile_cart(const httplib::Request &, httplib::Response &);
void export_record(const httplib::Request &, httplib::Response &);

struct QuotePriceHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { quote_price(req, res); } };
struct AuditConfigHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_config(req, res); } };
struct NormalizeManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_manifest(req, res); } };
struct RenderPromotionHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_promotion(req, res); } };
struct PruneScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_schedule(req, res); } };
struct ReconcileCartHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_cart(req, res); } };
struct ExportRecordHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_record(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/quote_price", QuotePriceHandler{})
        .Post("/audit_config", AuditConfigHandler{})
        .Post("/normalize_manifest", NormalizeManifestHandler{})
        .Post("/render_promotion", RenderPromotionHandler{})
        .Post("/prune_schedule", PruneScheduleHandler{})
        .Post("/reconcile_cart", ReconcileCartHandler{})
        .Post("/export_record", ExportRecordHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
