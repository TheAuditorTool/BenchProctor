#include <cstdlib>
#include "httplib.h"

void queue_retry(const httplib::Request &, httplib::Response &);
void normalize_connector(const httplib::Request &, httplib::Response &);
void rotate_schedule(const httplib::Request &, httplib::Response &);
void resolve_bundle(const httplib::Request &, httplib::Response &);
void annotate_header(const httplib::Request &, httplib::Response &);
void prune_partner(const httplib::Request &, httplib::Response &);
void merge_window(const httplib::Request &, httplib::Response &);

struct QueueRetryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { queue_retry(req, res); } };
struct NormalizeConnectorHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_connector(req, res); } };
struct RotateScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { rotate_schedule(req, res); } };
struct ResolveBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { resolve_bundle(req, res); } };
struct AnnotateHeaderHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_header(req, res); } };
struct PrunePartnerHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_partner(req, res); } };
struct MergeWindowHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { merge_window(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/queue_retry", QueueRetryHandler{})
        .Post("/normalize_connector", NormalizeConnectorHandler{})
        .Post("/rotate_schedule", RotateScheduleHandler{})
        .Post("/resolve_bundle", ResolveBundleHandler{})
        .Post("/annotate_header", AnnotateHeaderHandler{})
        .Post("/prune_partner", PrunePartnerHandler{})
        .Post("/merge_window", MergeWindowHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
