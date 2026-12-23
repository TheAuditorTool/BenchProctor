#include <cstdlib>
#include "httplib.h"

void dispatch_delivery(const httplib::Request &, httplib::Response &);
void verify_snapshot(const httplib::Request &, httplib::Response &);
void summarize_receipt(const httplib::Request &, httplib::Response &);
void collect_checkpoint(const httplib::Request &, httplib::Response &);
void summarize_delivery(const httplib::Request &, httplib::Response &);
void prune_index(const httplib::Request &, httplib::Response &);
void resolve_bundle(const httplib::Request &, httplib::Response &);

struct DispatchDeliveryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { dispatch_delivery(req, res); } };
struct VerifySnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_snapshot(req, res); } };
struct SummarizeReceiptHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_receipt(req, res); } };
struct CollectCheckpointHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_checkpoint(req, res); } };
struct SummarizeDeliveryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_delivery(req, res); } };
struct PruneIndexHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_index(req, res); } };
struct ResolveBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { resolve_bundle(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/dispatch_delivery", DispatchDeliveryHandler{})
        .Post("/verify_snapshot", VerifySnapshotHandler{})
        .Post("/summarize_receipt", SummarizeReceiptHandler{})
        .Post("/collect_checkpoint", CollectCheckpointHandler{})
        .Post("/summarize_delivery", SummarizeDeliveryHandler{})
        .Post("/prune_index", PruneIndexHandler{})
        .Post("/resolve_bundle", ResolveBundleHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
