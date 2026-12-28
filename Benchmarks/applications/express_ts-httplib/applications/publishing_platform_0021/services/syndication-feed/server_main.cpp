#include <cstdlib>
#include "httplib.h"

void push_syndication(const httplib::Request &, httplib::Response &);
void summarize_syndication(const httplib::Request &, httplib::Response &);
void normalize_profile(const httplib::Request &, httplib::Response &);
void publish_profile(const httplib::Request &, httplib::Response &);
void build_roster(const httplib::Request &, httplib::Response &);
void load_receipt(const httplib::Request &, httplib::Response &);
void compact_window(const httplib::Request &, httplib::Response &);
void audit_syndication(const httplib::Request &, httplib::Response &);

struct PushSyndicationHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { push_syndication(req, res); } };
struct SummarizeSyndicationHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_syndication(req, res); } };
struct NormalizeProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_profile(req, res); } };
struct PublishProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { publish_profile(req, res); } };
struct BuildRosterHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_roster(req, res); } };
struct LoadReceiptHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_receipt(req, res); } };
struct CompactWindowHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { compact_window(req, res); } };
struct AuditSyndicationHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_syndication(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/push_syndication", PushSyndicationHandler{})
        .Post("/summarize_syndication", SummarizeSyndicationHandler{})
        .Post("/normalize_profile/(.+)", NormalizeProfileHandler{})
        .Post("/publish_profile", PublishProfileHandler{})
        .Post("/build_roster/(.+)", BuildRosterHandler{})
        .Post("/load_receipt", LoadReceiptHandler{})
        .Post("/compact_window", CompactWindowHandler{})
        .Post("/audit_syndication", AuditSyndicationHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
