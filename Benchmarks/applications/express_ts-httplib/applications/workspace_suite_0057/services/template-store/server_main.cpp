#include <cstdlib>
#include "httplib.h"

void apply_template(const httplib::Request &, httplib::Response &);
void collect_membership(const httplib::Request &, httplib::Response &);
void format_summary(const httplib::Request &, httplib::Response &);
void rotate_profile(const httplib::Request &, httplib::Response &);
void resolve_checkpoint(const httplib::Request &, httplib::Response &);
void build_profile(const httplib::Request &, httplib::Response &);
void enrich_threshold(const httplib::Request &, httplib::Response &);
void load_header(const httplib::Request &, httplib::Response &);

struct ApplyTemplateHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { apply_template(req, res); } };
struct CollectMembershipHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_membership(req, res); } };
struct FormatSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_summary(req, res); } };
struct RotateProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { rotate_profile(req, res); } };
struct ResolveCheckpointHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { resolve_checkpoint(req, res); } };
struct BuildProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_profile(req, res); } };
struct EnrichThresholdHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_threshold(req, res); } };
struct LoadHeaderHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_header(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/apply_template", ApplyTemplateHandler{})
        .Post("/collect_membership", CollectMembershipHandler{})
        .Post("/format_summary", FormatSummaryHandler{})
        .Post("/rotate_profile", RotateProfileHandler{})
        .Post("/resolve_checkpoint", ResolveCheckpointHandler{})
        .Post("/build_profile", BuildProfileHandler{})
        .Post("/enrich_threshold", EnrichThresholdHandler{})
        .Post("/load_header", LoadHeaderHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
