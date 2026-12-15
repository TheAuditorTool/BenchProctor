#include <cstdlib>
#include "httplib.h"

void save_revision(const httplib::Request &, httplib::Response &);
void audit_snapshot(const httplib::Request &, httplib::Response &);
void fetch_schedule(const httplib::Request &, httplib::Response &);
void render_manifest(const httplib::Request &, httplib::Response &);
void verify_snapshot(const httplib::Request &, httplib::Response &);
void validate_config(const httplib::Request &, httplib::Response &);
void collect_manifest(const httplib::Request &, httplib::Response &);

struct SaveRevisionHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { save_revision(req, res); } };
struct AuditSnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { audit_snapshot(req, res); } };
struct FetchScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_schedule(req, res); } };
struct RenderManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_manifest(req, res); } };
struct VerifySnapshotHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_snapshot(req, res); } };
struct ValidateConfigHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { validate_config(req, res); } };
struct CollectManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_manifest(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/save_revision", SaveRevisionHandler{})
        .Post("/audit_snapshot", AuditSnapshotHandler{})
        .Post("/fetch_schedule", FetchScheduleHandler{})
        .Post("/render_manifest", RenderManifestHandler{})
        .Post("/verify_snapshot", VerifySnapshotHandler{})
        .Post("/validate_config", ValidateConfigHandler{})
        .Post("/collect_manifest", CollectManifestHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
