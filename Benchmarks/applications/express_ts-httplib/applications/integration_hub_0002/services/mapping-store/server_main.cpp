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

void map_field(const httplib::Request &, httplib::Response &);
void load_mapping(const httplib::Request &, httplib::Response &);
void build_policy(const httplib::Request &, httplib::Response &);
void archive_batch(const httplib::Request &, httplib::Response &);
void normalize_window(const httplib::Request &, httplib::Response &);
void merge_record(const httplib::Request &, httplib::Response &);
void normalize_receipt(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/map_field", &map_field);
    svr.Post("/load_mapping", &load_mapping);
    svr.Post("/build_policy", &build_policy);
    svr.Post("/archive_batch", &archive_batch);
    svr.Post("/normalize_window", &normalize_window);
    svr.Post("/merge_record", &merge_record);
    svr.Post("/normalize_receipt", &normalize_receipt);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
