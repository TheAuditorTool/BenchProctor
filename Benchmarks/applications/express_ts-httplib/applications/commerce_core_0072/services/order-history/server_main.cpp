#include <cstdlib>
#include "httplib.h"

void lookup_order(const httplib::Request &, httplib::Response &);
void render_snapshot(const httplib::Request &, httplib::Response &);
void verify_cart(const httplib::Request &, httplib::Response &);
void load_window(const httplib::Request &, httplib::Response &);
void prune_threshold(const httplib::Request &, httplib::Response &);
void normalize_record(const httplib::Request &, httplib::Response &);
void collect_snapshot(const httplib::Request &, httplib::Response &);

struct LookupOrderHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { lookup_order(req, res); } };
struct RenderSnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_snapshot(req, res); } };
struct VerifyCartHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_cart(req, res); } };
struct LoadWindowHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_window(req, res); } };
struct PruneThresholdHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_threshold(req, res); } };
struct NormalizeRecordHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_record(req, res); } };
struct CollectSnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_snapshot(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/lookup_order", LookupOrderHandler{})
        .Post("/render_snapshot", RenderSnapshotHandler{})
        .Post("/verify_cart", VerifyCartHandler{})
        .Post("/load_window", LoadWindowHandler{})
        .Post("/prune_threshold", PruneThresholdHandler{})
        .Post("/normalize_record", NormalizeRecordHandler{})
        .Post("/collect_snapshot", CollectSnapshotHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
