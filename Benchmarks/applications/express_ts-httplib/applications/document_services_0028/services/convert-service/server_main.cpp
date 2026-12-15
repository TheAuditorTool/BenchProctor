#include <cstdlib>
#include "httplib.h"

void run_conversion(const httplib::Request &, httplib::Response &);
void format_summary(const httplib::Request &, httplib::Response &);
void compact_signature(const httplib::Request &, httplib::Response &);
void validate_schedule(const httplib::Request &, httplib::Response &);
void verify_schedule(const httplib::Request &, httplib::Response &);
void format_index(const httplib::Request &, httplib::Response &);
void compact_policy(const httplib::Request &, httplib::Response &);

struct RunConversionHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { run_conversion(req, res); } };
struct FormatSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_summary(req, res); } };
struct CompactSignatureHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { compact_signature(req, res); } };
struct ValidateScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { validate_schedule(req, res); } };
struct VerifyScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_schedule(req, res); } };
struct FormatIndexHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { format_index(req, res); } };
struct CompactPolicyHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { compact_policy(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/run_conversion", RunConversionHandler{})
        .Post("/format_summary", FormatSummaryHandler{})
        .Post("/compact_signature", CompactSignatureHandler{})
        .Post("/validate_schedule", ValidateScheduleHandler{})
        .Post("/verify_schedule", VerifyScheduleHandler{})
        .Post("/format_index", FormatIndexHandler{})
        .Post("/compact_policy", CompactPolicyHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
