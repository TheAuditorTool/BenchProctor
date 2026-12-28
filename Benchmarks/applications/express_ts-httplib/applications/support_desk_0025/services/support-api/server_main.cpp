#include <cstdlib>
#include "httplib.h"

void create_ticket(const httplib::Request &, httplib::Response &);
void render_receipt(const httplib::Request &, httplib::Response &);
void publish_snapshot(const httplib::Request &, httplib::Response &);
void load_roster(const httplib::Request &, httplib::Response &);
void collect_macro(const httplib::Request &, httplib::Response &);
void format_roster(const httplib::Request &, httplib::Response &);
void summarize_index(const httplib::Request &, httplib::Response &);
void export_summary(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/create_ticket", &create_ticket);
    svr.Post("/render_receipt", &render_receipt);
    svr.Post("/publish_snapshot", &publish_snapshot);
    svr.Post("/load_roster", &load_roster);
    svr.Post("/collect_macro", &collect_macro);
    svr.Post("/format_roster", &format_roster);
    svr.Post("/summarize_index", &summarize_index);
    svr.Post("/export_summary", &export_summary);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
