// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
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

void load_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.body;
    std::string handshake;
    try { handshake = subtitle; } catch (...) { handshake.clear(); }
    std::string memo = std::string("/var/app/data/") + handshake.substr(handshake.find_last_of('/') + 1);
    std::remove(memo.c_str());
    res.set_content("ok", "text/plain");
}
