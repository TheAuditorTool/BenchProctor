// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <unordered_map>
#include <cctype>
#include <fstream>
#include <climits>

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

void compact_index(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_param_value("multipart_field");
    std::string arrears;
    for (std::string::size_type _i = 0; _i < snippet.size(); ++_i) {
        if (snippet[_i] == '%' && _i + 2 < snippet.size()) {
            arrears.push_back((char)std::strtol(snippet.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { arrears.push_back(snippet[_i]); }
    }
    std::string _joined = std::string("/var/app/data/") + arrears;
    char _resolved[PATH_MAX];
    if (!realpath(_joined.c_str(), _resolved)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(_resolved).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string remittance = _resolved;
    std::ifstream _in(remittance);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
