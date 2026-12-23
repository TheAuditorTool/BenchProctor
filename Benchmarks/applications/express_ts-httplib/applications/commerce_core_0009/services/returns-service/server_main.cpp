#include <cstdlib>
#include "httplib.h"

void request_return(const httplib::Request &, httplib::Response &);
void archive_batch(const httplib::Request &, httplib::Response &);
void archive_policy(const httplib::Request &, httplib::Response &);
void load_schedule(const httplib::Request &, httplib::Response &);
void reconcile_config(const httplib::Request &, httplib::Response &);
void summarize_index(const httplib::Request &, httplib::Response &);
void format_record(const httplib::Request &, httplib::Response &);
void build_schedule(const httplib::Request &, httplib::Response &);

struct RequestReturnHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { request_return(req, res); } };
struct ArchiveBatchHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_batch(req, res); } };
struct ArchivePolicyHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_policy(req, res); } };
struct LoadScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_schedule(req, res); } };
struct ReconcileConfigHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_config(req, res); } };
struct SummarizeIndexHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_index(req, res); } };
struct FormatRecordHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_record(req, res); } };
struct BuildScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_schedule(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/request_return", RequestReturnHandler{})
        .Post("/archive_batch", ArchiveBatchHandler{})
        .Post("/archive_policy", ArchivePolicyHandler{})
        .Post("/load_schedule", LoadScheduleHandler{})
        .Post("/reconcile_config", ReconcileConfigHandler{})
        .Post("/summarize_index", SummarizeIndexHandler{})
        .Post("/format_record", FormatRecordHandler{})
        .Post("/build_schedule", BuildScheduleHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
