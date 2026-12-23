#include <cstdlib>
#include "httplib.h"

void convert_fx(const httplib::Request &, httplib::Response &);
void annotate_summary(const httplib::Request &, httplib::Response &);
void publish_record(const httplib::Request &, httplib::Response &);
void format_index(const httplib::Request &, httplib::Response &);
void summarize_policy(const httplib::Request &, httplib::Response &);
void compact_batch(const httplib::Request &, httplib::Response &);
void build_wallet(const httplib::Request &, httplib::Response &);
void resolve_digest(const httplib::Request &, httplib::Response &);

struct ConvertFxHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { convert_fx(req, res); } };
struct AnnotateSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_summary(req, res); } };
struct PublishRecordHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { publish_record(req, res); } };
struct FormatIndexHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_index(req, res); } };
struct SummarizePolicyHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_policy(req, res); } };
struct CompactBatchHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { compact_batch(req, res); } };
struct BuildWalletHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_wallet(req, res); } };
struct ResolveDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { resolve_digest(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/convert_fx", ConvertFxHandler{})
        .Post("/annotate_summary/(.+)", AnnotateSummaryHandler{})
        .Post("/publish_record", PublishRecordHandler{})
        .Post("/format_index", FormatIndexHandler{})
        .Post("/summarize_policy", SummarizePolicyHandler{})
        .Post("/compact_batch", CompactBatchHandler{})
        .Post("/build_wallet", BuildWalletHandler{})
        .Post("/resolve_digest", ResolveDigestHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
