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

void invite_member(const httplib::Request &, httplib::Response &);
void fetch_checkpoint(const httplib::Request &, httplib::Response &);
void summarize_index(const httplib::Request &, httplib::Response &);
void normalize_config(const httplib::Request &, httplib::Response &);
void render_window(const httplib::Request &, httplib::Response &);
void enrich_membership(const httplib::Request &, httplib::Response &);
void publish_checkpoint(const httplib::Request &, httplib::Response &);
void prune_window(const httplib::Request &, httplib::Response &);

int main()
{
    httplib::Server svr;
    svr.Get("/health", [](const httplib::Request &, httplib::Response &res) { res.set_content("ok", "text/plain"); });
    svr.Post("/invite_member", &invite_member);
    svr.Post("/fetch_checkpoint/:id", &fetch_checkpoint);
    svr.Post("/summarize_index/:id", &summarize_index);
    svr.Post("/normalize_config", &normalize_config);
    svr.Post("/render_window", &render_window);
    svr.Post("/enrich_membership/:id", &enrich_membership);
    svr.Post("/publish_checkpoint", &publish_checkpoint);
    svr.Post("/prune_window", &prune_window);
    const char *_port_env = std::getenv("PORT");
    int _port = _port_env ? std::atoi(_port_env) : 8080;
    svr.listen("0.0.0.0", _port);
    return 0;
}
