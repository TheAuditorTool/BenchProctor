#include <cstdlib>
#include "httplib.h"

void rollout_config(const httplib::Request &, httplib::Response &);
void verify_schedule(const httplib::Request &, httplib::Response &);
void compact_manifest(const httplib::Request &, httplib::Response &);
void load_schedule(const httplib::Request &, httplib::Response &);
void collect_schedule(const httplib::Request &, httplib::Response &);
void render_checkpoint(const httplib::Request &, httplib::Response &);
void validate_manifest(const httplib::Request &, httplib::Response &);

struct RolloutConfigHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { rollout_config(req, res); } };
struct VerifyScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { verify_schedule(req, res); } };
struct CompactManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { compact_manifest(req, res); } };
struct LoadScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_schedule(req, res); } };
struct CollectScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { collect_schedule(req, res); } };
struct RenderCheckpointHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_checkpoint(req, res); } };
struct ValidateManifestHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { validate_manifest(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/rollout_config", RolloutConfigHandler{})
        .Post("/verify_schedule", VerifyScheduleHandler{})
        .Post("/compact_manifest", CompactManifestHandler{})
        .Post("/load_schedule", LoadScheduleHandler{})
        .Post("/collect_schedule", CollectScheduleHandler{})
        .Post("/render_checkpoint", RenderCheckpointHandler{})
        .Post("/validate_manifest", ValidateManifestHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
