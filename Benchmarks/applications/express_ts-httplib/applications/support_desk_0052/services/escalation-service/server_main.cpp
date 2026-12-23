#include <cstdlib>
#include "httplib.h"

void raise_escalation(const httplib::Request &, httplib::Response &);
void rotate_index(const httplib::Request &, httplib::Response &);
void collect_header(const httplib::Request &, httplib::Response &);
void prune_macro(const httplib::Request &, httplib::Response &);
void normalize_escalation(const httplib::Request &, httplib::Response &);
void build_macro(const httplib::Request &, httplib::Response &);
void annotate_bundle(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/raise_escalation", &raise_escalation);
    svr.Post("/rotate_index", &rotate_index);
    svr.Post("/collect_header", &collect_header);
    svr.Post("/prune_macro", &prune_macro);
    svr.Post("/normalize_escalation", &normalize_escalation);
    svr.Post("/build_macro", &build_macro);
    svr.Post("/annotate_bundle", &annotate_bundle);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
