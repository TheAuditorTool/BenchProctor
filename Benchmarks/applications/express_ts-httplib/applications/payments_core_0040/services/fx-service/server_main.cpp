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

void convert_fx(const httplib::Request &, httplib::Response &);
void normalize_record(const httplib::Request &, httplib::Response &);
void archive_threshold(const httplib::Request &, httplib::Response &);
void normalize_header(const httplib::Request &, httplib::Response &);
void format_digest(const httplib::Request &, httplib::Response &);
void archive_snapshot(const httplib::Request &, httplib::Response &);
void build_report(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/convert_fx", &convert_fx);
    svr.Post("/normalize_record", &normalize_record);
    svr.Post("/archive_threshold", &archive_threshold);
    svr.Post("/normalize_header", &normalize_header);
    svr.Post("/format_digest", &format_digest);
    svr.Post("/archive_snapshot", &archive_snapshot);
    svr.Post("/build_report/:id", &build_report);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
