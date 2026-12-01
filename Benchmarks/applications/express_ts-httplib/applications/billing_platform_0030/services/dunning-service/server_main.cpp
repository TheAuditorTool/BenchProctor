#include <iostream>
#include <string>
#include <unordered_map>
#include <functional>
#include <vector>
#include <utility>
#include <cstdlib>

namespace httplib {
struct Request {
    std::string get_param_value(const std::string &key) const;
    std::string get_header_value(const std::string &key) const;
    std::unordered_map<std::string, std::string> path_params;
    std::string body;
};
struct Response {
    void set_content(const std::string &s, const std::string &type);
    void set_header(const std::string &key, const std::string &val);
    void set_redirect(const std::string &url, int status);
    int status;
    std::string body;
};
struct Result {};
struct Client {
    Client(const std::string &host, int port);
    Result Post(const std::string &path, const std::string &body, const std::string &content_type);
};
struct Server {
    typedef std::function<void(const Request &, Response &)> Handler;
    void Get(const std::string &pattern, Handler handler);
    void Post(const std::string &pattern, Handler handler);
    bool listen(const std::string &host, int port);
    std::vector<std::pair<std::string, Handler>> routes_;
};
}

void send_dunning_notice(const httplib::Request &, httplib::Response &);
void format_bundle(const httplib::Request &, httplib::Response &);
void verify_ledger(const httplib::Request &, httplib::Response &);
void prune_charge(const httplib::Request &, httplib::Response &);
void archive_digest(const httplib::Request &, httplib::Response &);
void compact_index(const httplib::Request &, httplib::Response &);
void normalize_snapshot(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/send_dunning_notice", &send_dunning_notice);
    svr.Post("/format_bundle", &format_bundle);
    svr.Post("/verify_ledger", &verify_ledger);
    svr.Post("/prune_charge", &prune_charge);
    svr.Post("/archive_digest", &archive_digest);
    svr.Post("/compact_index", &compact_index);
    svr.Post("/normalize_snapshot", &normalize_snapshot);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
