#include <cstdlib>
#include "httplib.h"

void apply_template(const httplib::Request &, httplib::Response &);
void annotate_bundle(const httplib::Request &, httplib::Response &);
void format_comment(const httplib::Request &, httplib::Response &);
void merge_header(const httplib::Request &, httplib::Response &);
void annotate_report(const httplib::Request &, httplib::Response &);
void archive_header(const httplib::Request &, httplib::Response &);
void summarize_report(const httplib::Request &, httplib::Response &);

struct ApplyTemplateHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { apply_template(req, res); } };
struct AnnotateBundleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_bundle(req, res); } };
struct FormatCommentHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_comment(req, res); } };
struct MergeHeaderHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { merge_header(req, res); } };
struct AnnotateReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_report(req, res); } };
struct ArchiveHeaderHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { archive_header(req, res); } };
struct SummarizeReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_report(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/apply_template", ApplyTemplateHandler{})
        .Post("/annotate_bundle", AnnotateBundleHandler{})
        .Post("/format_comment", FormatCommentHandler{})
        .Post("/merge_header", MergeHeaderHandler{})
        .Post("/annotate_report", AnnotateReportHandler{})
        .Post("/archive_header", ArchiveHeaderHandler{})
        .Post("/summarize_report", SummarizeReportHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
