#include <cstdlib>
#include "httplib.h"

void sync_watchlist(const httplib::Request &, httplib::Response &);
void archive_summary(const httplib::Request &, httplib::Response &);
void annotate_checkpoint(const httplib::Request &, httplib::Response &);
void summarize_screening(const httplib::Request &, httplib::Response &);
void fetch_window(const httplib::Request &, httplib::Response &);
void annotate_profile(const httplib::Request &, httplib::Response &);
void collect_schedule(const httplib::Request &, httplib::Response &);
void fetch_screening(const httplib::Request &, httplib::Response &);

struct SyncWatchlistHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { sync_watchlist(req, res); } };
struct ArchiveSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_summary(req, res); } };
struct AnnotateCheckpointHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_checkpoint(req, res); } };
struct SummarizeScreeningHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_screening(req, res); } };
struct FetchWindowHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_window(req, res); } };
struct AnnotateProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_profile(req, res); } };
struct CollectScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_schedule(req, res); } };
struct FetchScreeningHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_screening(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/sync_watchlist", SyncWatchlistHandler{})
        .Post("/archive_summary", ArchiveSummaryHandler{})
        .Post("/annotate_checkpoint", AnnotateCheckpointHandler{})
        .Post("/summarize_screening", SummarizeScreeningHandler{})
        .Post("/fetch_window", FetchWindowHandler{})
        .Post("/annotate_profile", AnnotateProfileHandler{})
        .Post("/collect_schedule", CollectScheduleHandler{})
        .Post("/fetch_screening", FetchScreeningHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
