#include <cstdlib>
#include "httplib.h"

void upload_asset(const httplib::Request &, httplib::Response &);
void prune_record(const httplib::Request &, httplib::Response &);
void collect_record(const httplib::Request &, httplib::Response &);
void compact_schedule(const httplib::Request &, httplib::Response &);
void load_index(const httplib::Request &, httplib::Response &);
void resolve_schedule(const httplib::Request &, httplib::Response &);
void format_snapshot(const httplib::Request &, httplib::Response &);

struct UploadAssetHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { upload_asset(req, res); } };
struct PruneRecordHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_record(req, res); } };
struct CollectRecordHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_record(req, res); } };
struct CompactScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { compact_schedule(req, res); } };
struct LoadIndexHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_index(req, res); } };
struct ResolveScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { resolve_schedule(req, res); } };
struct FormatSnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_snapshot(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/upload_asset", UploadAssetHandler{})
        .Post("/prune_record", PruneRecordHandler{})
        .Post("/collect_record", CollectRecordHandler{})
        .Post("/compact_schedule", CompactScheduleHandler{})
        .Post("/load_index", LoadIndexHandler{})
        .Post("/resolve_schedule", ResolveScheduleHandler{})
        .Post("/format_snapshot", FormatSnapshotHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
