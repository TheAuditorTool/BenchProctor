#include <cstdlib>
#include "httplib.h"

void create_session(const httplib::Request &, httplib::Response &);
void load_record(const httplib::Request &, httplib::Response &);
void validate_receipt(const httplib::Request &, httplib::Response &);
void merge_profile(const httplib::Request &, httplib::Response &);
void archive_summary(const httplib::Request &, httplib::Response &);
void rotate_record(const httplib::Request &, httplib::Response &);
void collect_policy(const httplib::Request &, httplib::Response &);
void prune_receipt(const httplib::Request &, httplib::Response &);

struct CreateSessionHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { create_session(req, res); } };
struct LoadRecordHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_record(req, res); } };
struct ValidateReceiptHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { validate_receipt(req, res); } };
struct MergeProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { merge_profile(req, res); } };
struct ArchiveSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_summary(req, res); } };
struct RotateRecordHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { rotate_record(req, res); } };
struct CollectPolicyHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_policy(req, res); } };
struct PruneReceiptHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_receipt(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/create_session", CreateSessionHandler{})
        .Post("/load_record", LoadRecordHandler{})
        .Post("/validate_receipt", ValidateReceiptHandler{})
        .Post("/merge_profile", MergeProfileHandler{})
        .Post("/archive_summary", ArchiveSummaryHandler{})
        .Post("/rotate_record", RotateRecordHandler{})
        .Post("/collect_policy", CollectPolicyHandler{})
        .Post("/prune_receipt", PruneReceiptHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
