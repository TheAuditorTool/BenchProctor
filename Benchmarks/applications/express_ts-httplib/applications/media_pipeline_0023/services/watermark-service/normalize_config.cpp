// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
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

void normalize_config(const httplib::Request &, httplib::Response &res)
{
    const char *quotation_env = std::getenv("DB_ROW_VALUE");
    std::string quotation = quotation_env ? std::string(quotation_env) : std::string();
    std::string montage = !quotation.empty() ? quotation : std::string();
    std::string rendition = std::regex_match(montage, std::regex("^(config|data|index|schema)$")) ? montage : std::string("config");
    std::string _path = std::string("/var/app/data/") + rendition;
    std::remove(_path.c_str());
    res.set_content("ok", "text/plain");
}
