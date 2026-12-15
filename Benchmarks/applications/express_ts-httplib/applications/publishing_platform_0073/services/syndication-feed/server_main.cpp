#include <cstdlib>
#include "httplib.h"

void push_syndication(const httplib::Request &, httplib::Response &);
void verify_header(const httplib::Request &, httplib::Response &);
void fetch_record(const httplib::Request &, httplib::Response &);
void verify_taxonomy(const httplib::Request &, httplib::Response &);
void format_record(const httplib::Request &, httplib::Response &);
void load_roster(const httplib::Request &, httplib::Response &);
void build_checkpoint(const httplib::Request &, httplib::Response &);
void archive_batch(const httplib::Request &, httplib::Response &);

struct PushSyndicationHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { push_syndication(req, res); } };
struct VerifyHeaderHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_header(req, res); } };
struct FetchRecordHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_record(req, res); } };
struct VerifyTaxonomyHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_taxonomy(req, res); } };
struct FormatRecordHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_record(req, res); } };
struct LoadRosterHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_roster(req, res); } };
struct BuildCheckpointHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_checkpoint(req, res); } };
struct ArchiveBatchHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_batch(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/push_syndication", PushSyndicationHandler{})
        .Post("/verify_header", VerifyHeaderHandler{})
        .Post("/fetch_record", FetchRecordHandler{})
        .Post("/verify_taxonomy", VerifyTaxonomyHandler{})
        .Post("/format_record", FormatRecordHandler{})
        .Post("/load_roster", LoadRosterHandler{})
        .Post("/build_checkpoint", BuildCheckpointHandler{})
        .Post("/archive_batch", ArchiveBatchHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
