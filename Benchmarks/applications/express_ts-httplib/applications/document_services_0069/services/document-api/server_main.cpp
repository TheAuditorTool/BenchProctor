#include <cstdlib>
#include "httplib.h"

void upload_document(const httplib::Request &, httplib::Response &);
void load_policy(const httplib::Request &, httplib::Response &);
void collect_profile(const httplib::Request &, httplib::Response &);
void fetch_config(const httplib::Request &, httplib::Response &);
void normalize_index(const httplib::Request &, httplib::Response &);
void collect_threshold(const httplib::Request &, httplib::Response &);
void load_roster(const httplib::Request &, httplib::Response &);
void prune_summary(const httplib::Request &, httplib::Response &);

struct UploadDocumentHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { upload_document(req, res); } };
struct LoadPolicyHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_policy(req, res); } };
struct CollectProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_profile(req, res); } };
struct FetchConfigHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_config(req, res); } };
struct NormalizeIndexHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_index(req, res); } };
struct CollectThresholdHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_threshold(req, res); } };
struct LoadRosterHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_roster(req, res); } };
struct PruneSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_summary(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/upload_document", UploadDocumentHandler{})
        .Post("/load_policy/(.+)", LoadPolicyHandler{})
        .Post("/collect_profile", CollectProfileHandler{})
        .Post("/fetch_config/(.+)", FetchConfigHandler{})
        .Post("/normalize_index", NormalizeIndexHandler{})
        .Post("/collect_threshold", CollectThresholdHandler{})
        .Post("/load_roster", LoadRosterHandler{})
        .Post("/prune_summary", PruneSummaryHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
