#include <cstdlib>
#include "httplib.h"

void register_environment(const httplib::Request &, httplib::Response &);
void resolve_snapshot(const httplib::Request &, httplib::Response &);
void prune_roster(const httplib::Request &, httplib::Response &);
void validate_profile(const httplib::Request &, httplib::Response &);
void fetch_approval(const httplib::Request &, httplib::Response &);
void rotate_receipt(const httplib::Request &, httplib::Response &);
void rotate_profile(const httplib::Request &, httplib::Response &);
void archive_checkpoint(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/register_environment", &register_environment);
    svr.Post("/resolve_snapshot", &resolve_snapshot);
    svr.Post("/prune_roster", &prune_roster);
    svr.Post("/validate_profile", &validate_profile);
    svr.Post("/fetch_approval", &fetch_approval);
    svr.Post("/rotate_receipt", &rotate_receipt);
    svr.Post("/rotate_profile", &rotate_profile);
    svr.Post("/archive_checkpoint", &archive_checkpoint);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
