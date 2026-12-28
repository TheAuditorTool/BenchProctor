#include <cstdlib>
#include "httplib.h"

void extract_caption(const httplib::Request &, httplib::Response &);
void normalize_checkpoint(const httplib::Request &, httplib::Response &);
void annotate_profile(const httplib::Request &, httplib::Response &);
void compact_summary(const httplib::Request &, httplib::Response &);
void compact_snapshot(const httplib::Request &, httplib::Response &);
void compact_policy(const httplib::Request &, httplib::Response &);
void annotate_receipt(const httplib::Request &, httplib::Response &);
void merge_summary(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/extract_caption", &extract_caption);
    svr.Post("/normalize_checkpoint", &normalize_checkpoint);
    svr.Post("/annotate_profile", &annotate_profile);
    svr.Post("/compact_summary", &compact_summary);
    svr.Post("/compact_snapshot", &compact_snapshot);
    svr.Post("/compact_policy", &compact_policy);
    svr.Post("/annotate_receipt", &annotate_receipt);
    svr.Post("/merge_summary", &merge_summary);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
