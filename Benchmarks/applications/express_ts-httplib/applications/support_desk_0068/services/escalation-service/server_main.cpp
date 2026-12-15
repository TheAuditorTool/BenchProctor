#include <cstdlib>
#include "httplib.h"

void raise_escalation(const httplib::Request &, httplib::Response &);
void validate_manifest(const httplib::Request &, httplib::Response &);
void verify_config(const httplib::Request &, httplib::Response &);
void rotate_escalation(const httplib::Request &, httplib::Response &);
void reconcile_index(const httplib::Request &, httplib::Response &);
void annotate_window(const httplib::Request &, httplib::Response &);
void export_roster(const httplib::Request &, httplib::Response &);

struct RaiseEscalationHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { raise_escalation(req, res); } };
struct ValidateManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { validate_manifest(req, res); } };
struct VerifyConfigHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_config(req, res); } };
struct RotateEscalationHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { rotate_escalation(req, res); } };
struct ReconcileIndexHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { reconcile_index(req, res); } };
struct AnnotateWindowHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { annotate_window(req, res); } };
struct ExportRosterHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { export_roster(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/raise_escalation", RaiseEscalationHandler{})
        .Post("/validate_manifest", ValidateManifestHandler{})
        .Post("/verify_config", VerifyConfigHandler{})
        .Post("/rotate_escalation", RotateEscalationHandler{})
        .Post("/reconcile_index", ReconcileIndexHandler{})
        .Post("/annotate_window", AnnotateWindowHandler{})
        .Post("/export_roster", ExportRosterHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
