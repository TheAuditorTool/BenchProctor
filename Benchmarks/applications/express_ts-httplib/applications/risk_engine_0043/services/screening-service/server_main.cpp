#include <cstdlib>
#include "httplib.h"

void run_screening(const httplib::Request &, httplib::Response &);
void resolve_manifest(const httplib::Request &, httplib::Response &);
void compact_receipt(const httplib::Request &, httplib::Response &);
void compact_summary(const httplib::Request &, httplib::Response &);
void prune_roster(const httplib::Request &, httplib::Response &);
void rotate_screening(const httplib::Request &, httplib::Response &);
void fetch_roster(const httplib::Request &, httplib::Response &);
void format_decision(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/run_screening", &run_screening);
    svr.Post("/resolve_manifest", &resolve_manifest);
    svr.Post("/compact_receipt", &compact_receipt);
    svr.Post("/compact_summary", &compact_summary);
    svr.Post("/prune_roster", &prune_roster);
    svr.Post("/rotate_screening", &rotate_screening);
    svr.Post("/fetch_roster", &fetch_roster);
    svr.Post("/format_decision", &format_decision);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
