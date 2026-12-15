#include <cstdlib>
#include "httplib.h"

void post_ledger_entry(const httplib::Request &, httplib::Response &);
void render_header(const httplib::Request &, httplib::Response &);
void rotate_batch(const httplib::Request &, httplib::Response &);
void render_batch(const httplib::Request &, httplib::Response &);
void enrich_invoice(const httplib::Request &, httplib::Response &);
void audit_policy(const httplib::Request &, httplib::Response &);
void rotate_header(const httplib::Request &, httplib::Response &);
void summarize_ledger(const httplib::Request &, httplib::Response &);

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);
struct RouteEntry { const char *path; HttplibHandler handler; };
static const RouteEntry kRoutes[] = {
    {"/post_ledger_entry", post_ledger_entry},
    {"/render_header", render_header},
    {"/rotate_batch", rotate_batch},
    {"/render_batch", render_batch},
    {"/enrich_invoice", enrich_invoice},
    {"/audit_policy", audit_policy},
    {"/rotate_header", rotate_header},
    {"/summarize_ledger", summarize_ledger},
};

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    for (const RouteEntry &route : kRoutes) svr.Post(route.path, route.handler);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
