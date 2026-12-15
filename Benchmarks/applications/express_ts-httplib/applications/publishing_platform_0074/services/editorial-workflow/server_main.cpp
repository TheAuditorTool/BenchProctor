#include <cstdlib>
#include "httplib.h"

void review_editorial(const httplib::Request &, httplib::Response &);
void prune_roster(const httplib::Request &, httplib::Response &);
void normalize_roster(const httplib::Request &, httplib::Response &);
void fetch_profile(const httplib::Request &, httplib::Response &);
void normalize_profile(const httplib::Request &, httplib::Response &);
void load_revision(const httplib::Request &, httplib::Response &);
void resolve_roster(const httplib::Request &, httplib::Response &);

struct ReviewEditorialHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { review_editorial(req, res); } };
struct PruneRosterHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { prune_roster(req, res); } };
struct NormalizeRosterHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_roster(req, res); } };
struct FetchProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { fetch_profile(req, res); } };
struct NormalizeProfileHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { normalize_profile(req, res); } };
struct LoadRevisionHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { load_revision(req, res); } };
struct ResolveRosterHandler { void operator()(const httplib::Request &req, httplib::Response &res) const { resolve_roster(req, res); } };

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr
        .Post("/review_editorial", ReviewEditorialHandler{})
        .Post("/prune_roster", PruneRosterHandler{})
        .Post("/normalize_roster", NormalizeRosterHandler{})
        .Post("/fetch_profile", FetchProfileHandler{})
        .Post("/normalize_profile", NormalizeProfileHandler{})
        .Post("/load_revision", LoadRevisionHandler{})
        .Post("/resolve_roster", ResolveRosterHandler{});
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
