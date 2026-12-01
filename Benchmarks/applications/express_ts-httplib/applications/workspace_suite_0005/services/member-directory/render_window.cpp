// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unordered_map>
#include <cctype>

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
}

void render_window(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_param_value("field");
    std::string snippet = !citation.empty() ? citation : std::string();
    std::string caption = (snippet == "/bin/echo" || snippet == "/bin/cat") ? snippet : std::string("/bin/echo");
    std::system(caption.c_str());
    res.set_content("ok", "text/plain");
}
