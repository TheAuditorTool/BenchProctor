#include <cstdlib>
#include "httplib.h"

void publish_artifact(const httplib::Request &, httplib::Response &);
void format_report(const httplib::Request &, httplib::Response &);
void archive_receipt(const httplib::Request &, httplib::Response &);
void format_window(const httplib::Request &, httplib::Response &);
void load_index(const httplib::Request &, httplib::Response &);
void format_artifact(const httplib::Request &, httplib::Response &);
void render_record(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/publish_artifact", &publish_artifact);
    svr.Post("/format_report", &format_report);
    svr.Post("/archive_receipt/(.+)", &archive_receipt);
    svr.Post("/format_window", &format_window);
    svr.Post("/load_index", &load_index);
    svr.Post("/format_artifact", &format_artifact);
    svr.Post("/render_record", &render_record);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
