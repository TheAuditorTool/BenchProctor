// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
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

void archive_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_header_value("Referer");
    std::string backorder;
    for (std::string::size_type _i = 0; _i < preface.size(); ++_i) {
        if (preface[_i] == '%' && _i + 2 < preface.size()) {
            backorder.push_back((char)std::strtol(preface.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { backorder.push_back(preface[_i]); }
    }
    std::string restock = (backorder == "/bin/echo" || backorder == "/bin/cat") ? backorder : std::string("/bin/echo");
    FILE *_p = popen(restock.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
