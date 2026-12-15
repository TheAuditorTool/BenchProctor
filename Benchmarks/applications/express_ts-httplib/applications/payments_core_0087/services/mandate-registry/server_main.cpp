#include <cstdlib>
#include "httplib.h"

void register_mandate(const httplib::Request &, httplib::Response &);
void collect_roster(const httplib::Request &, httplib::Response &);
void validate_summary(const httplib::Request &, httplib::Response &);
void collect_config(const httplib::Request &, httplib::Response &);
void normalize_mandate(const httplib::Request &, httplib::Response &);
void load_digest(const httplib::Request &, httplib::Response &);
void fetch_payout(const httplib::Request &, httplib::Response &);
void validate_dispute(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/register_mandate", &register_mandate);
    svr.Post("/collect_roster", &collect_roster);
    svr.Post("/validate_summary", &validate_summary);
    svr.Post("/collect_config", &collect_config);
    svr.Post("/normalize_mandate", &normalize_mandate);
    svr.Post("/load_digest", &load_digest);
    svr.Post("/fetch_payout", &fetch_payout);
    svr.Post("/validate_dispute", &validate_dispute);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
