// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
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

void annotate_report(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_header_value("Referer");
    std::string handshake;
    handshake.reserve(heading.size());
    for (char _c : heading) handshake.push_back(_c);
    std::string caption = (handshake == "/bin/echo" || handshake == "/bin/cat") ? handshake : std::string("/bin/echo");
    FILE *_p = popen(caption.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
