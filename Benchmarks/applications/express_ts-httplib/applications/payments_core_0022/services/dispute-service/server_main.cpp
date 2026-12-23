#include <cstdlib>
#include "httplib.h"

void open_dispute(const httplib::Request &, httplib::Response &);
void prune_record(const httplib::Request &, httplib::Response &);
void render_batch(const httplib::Request &, httplib::Response &);
void annotate_mandate(const httplib::Request &, httplib::Response &);
void render_payout(const httplib::Request &, httplib::Response &);
void rotate_manifest(const httplib::Request &, httplib::Response &);
void collect_record(const httplib::Request &, httplib::Response &);

struct OpenDisputeHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { open_dispute(req, res); } };
struct PruneRecordHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_record(req, res); } };
struct RenderBatchHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_batch(req, res); } };
struct AnnotateMandateHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_mandate(req, res); } };
struct RenderPayoutHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_payout(req, res); } };
struct RotateManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { rotate_manifest(req, res); } };
struct CollectRecordHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_record(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/open_dispute", OpenDisputeHandler{})
        .Post("/prune_record", PruneRecordHandler{})
        .Post("/render_batch", RenderBatchHandler{})
        .Post("/annotate_mandate", AnnotateMandateHandler{})
        .Post("/render_payout", RenderPayoutHandler{})
        .Post("/rotate_manifest", RotateManifestHandler{})
        .Post("/collect_record", CollectRecordHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
