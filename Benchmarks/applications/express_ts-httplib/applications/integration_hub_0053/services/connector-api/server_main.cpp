#include <cstdlib>
#include "httplib.h"

void invoke_connector(const httplib::Request &, httplib::Response &);
void resolve_mapping(const httplib::Request &, httplib::Response &);
void annotate_summary(const httplib::Request &, httplib::Response &);
void collect_window(const httplib::Request &, httplib::Response &);
void audit_summary(const httplib::Request &, httplib::Response &);
void format_window(const httplib::Request &, httplib::Response &);
void render_profile(const httplib::Request &, httplib::Response &);
void rotate_index(const httplib::Request &, httplib::Response &);

struct InvokeConnectorHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { invoke_connector(req, res); } };
struct ResolveMappingHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { resolve_mapping(req, res); } };
struct AnnotateSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_summary(req, res); } };
struct CollectWindowHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_window(req, res); } };
struct AuditSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_summary(req, res); } };
struct FormatWindowHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_window(req, res); } };
struct RenderProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_profile(req, res); } };
struct RotateIndexHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { rotate_index(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/invoke_connector", InvokeConnectorHandler{})
        .Post("/resolve_mapping", ResolveMappingHandler{})
        .Post("/annotate_summary", AnnotateSummaryHandler{})
        .Post("/collect_window", CollectWindowHandler{})
        .Post("/audit_summary", AuditSummaryHandler{})
        .Post("/format_window", FormatWindowHandler{})
        .Post("/render_profile", RenderProfileHandler{})
        .Post("/rotate_index", RotateIndexHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
