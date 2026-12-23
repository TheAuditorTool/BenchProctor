#include <cstdlib>
#include "httplib.h"

void store_archive(const httplib::Request &, httplib::Response &);
void format_schedule(const httplib::Request &, httplib::Response &);
void publish_window(const httplib::Request &, httplib::Response &);
void publish_schedule(const httplib::Request &, httplib::Response &);
void prune_digest(const httplib::Request &, httplib::Response &);
void load_checkpoint(const httplib::Request &, httplib::Response &);
void summarize_snapshot(const httplib::Request &, httplib::Response &);

struct StoreArchiveHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { store_archive(req, res); } };
struct FormatScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_schedule(req, res); } };
struct PublishWindowHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { publish_window(req, res); } };
struct PublishScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { publish_schedule(req, res); } };
struct PruneDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_digest(req, res); } };
struct LoadCheckpointHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_checkpoint(req, res); } };
struct SummarizeSnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_snapshot(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/store_archive", StoreArchiveHandler{})
        .Post("/format_schedule", FormatScheduleHandler{})
        .Post("/publish_window", PublishWindowHandler{})
        .Post("/publish_schedule/(.+)", PublishScheduleHandler{})
        .Post("/prune_digest", PruneDigestHandler{})
        .Post("/load_checkpoint", LoadCheckpointHandler{})
        .Post("/summarize_snapshot", SummarizeSnapshotHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
