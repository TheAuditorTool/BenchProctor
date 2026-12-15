#include <cstdlib>
#include "httplib.h"

void check_sla(const httplib::Request &, httplib::Response &);
void rotate_roster(const httplib::Request &, httplib::Response &);
void render_roster(const httplib::Request &, httplib::Response &);
void enrich_schedule(const httplib::Request &, httplib::Response &);
void publish_index(const httplib::Request &, httplib::Response &);
void merge_profile(const httplib::Request &, httplib::Response &);
void summarize_config(const httplib::Request &, httplib::Response &);

struct CheckSlaHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { check_sla(req, res); } };
struct RotateRosterHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { rotate_roster(req, res); } };
struct RenderRosterHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { render_roster(req, res); } };
struct EnrichScheduleHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { enrich_schedule(req, res); } };
struct PublishIndexHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { publish_index(req, res); } };
struct MergeProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { merge_profile(req, res); } };
struct SummarizeConfigHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { summarize_config(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/check_sla", CheckSlaHandler{})
        .Post("/rotate_roster", RotateRosterHandler{})
        .Post("/render_roster", RenderRosterHandler{})
        .Post("/enrich_schedule", EnrichScheduleHandler{})
        .Post("/publish_index", PublishIndexHandler{})
        .Post("/merge_profile", MergeProfileHandler{})
        .Post("/summarize_config", SummarizeConfigHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
