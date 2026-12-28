#include <cstdlib>
#include "httplib.h"

void convert_fx(const httplib::Request &, httplib::Response &);
void build_schedule(const httplib::Request &, httplib::Response &);
void validate_report(const httplib::Request &, httplib::Response &);
void load_digest(const httplib::Request &, httplib::Response &);
void validate_summary(const httplib::Request &, httplib::Response &);
void export_config(const httplib::Request &, httplib::Response &);
void validate_schedule(const httplib::Request &, httplib::Response &);

struct ConvertFxHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { convert_fx(req, res); } };
struct BuildScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { build_schedule(req, res); } };
struct ValidateReportHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { validate_report(req, res); } };
struct LoadDigestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_digest(req, res); } };
struct ValidateSummaryHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { validate_summary(req, res); } };
struct ExportConfigHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_config(req, res); } };
struct ValidateScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { validate_schedule(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/convert_fx", ConvertFxHandler{})
        .Post("/build_schedule", BuildScheduleHandler{})
        .Post("/validate_report", ValidateReportHandler{})
        .Post("/load_digest", LoadDigestHandler{})
        .Post("/validate_summary", ValidateSummaryHandler{})
        .Post("/export_config", ExportConfigHandler{})
        .Post("/validate_schedule", ValidateScheduleHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
