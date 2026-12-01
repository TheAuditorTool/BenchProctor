// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unordered_map>
#include <regex>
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

void enrich_index(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_param_value("multipart_field");
    std::string _raw = memo;
    auto _closure = [&_raw]() { std::string::size_type _e = _raw.find_last_not_of(" \t\r\n"); return _e == std::string::npos ? _raw : _raw.substr(0, _e + 1); };
    std::string addendum = _closure();
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string dossier = std::regex_match(addendum, _re) ? addendum : std::string("default");
    std::string _path = std::string("/var/app/data/") + dossier;
    std::remove(_path.c_str());
    res.set_content("ok", "text/plain");
}
