// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <sys/wait.h>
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

void enrich_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("Cookie");
    std::string handshake;
    for (std::string::size_type _i = 0; _i < subtitle.size(); ++_i) {
        if (subtitle[_i] == '%' && _i + 2 < subtitle.size()) {
            handshake.push_back((char)std::strtol(subtitle.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { handshake.push_back(subtitle[_i]); }
    }
    std::string notice = (handshake == "/bin/echo" || handshake == "/bin/cat") ? handshake : std::string("/bin/echo");
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", notice.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
