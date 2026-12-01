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
void rotate_receipt(const httplib::Request &, httplib::Response &);
void rotate_window(const httplib::Request &, httplib::Response &);
void export_header(const httplib::Request &, httplib::Response &);
void summarize_digest(const httplib::Request &, httplib::Response &);
void normalize_record(const httplib::Request &, httplib::Response &);
void rotate_bundle(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/send_dunning_notice", &send_dunning_notice);
    svr.Post("/rotate_receipt/:id", &rotate_receipt);
    svr.Post("/rotate_window", &rotate_window);
    svr.Post("/export_header", &export_header);
    svr.Post("/summarize_digest", &summarize_digest);
    svr.Post("/normalize_record", &normalize_record);
    svr.Post("/rotate_bundle", &rotate_bundle);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
