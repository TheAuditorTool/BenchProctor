// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <unordered_map>
#include <filesystem>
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

void render_digest(const httplib::Request &, httplib::Response &res)
{
    const char *headline_env = std::getenv("RISK_INPUT_0007");
    std::string headline = headline_env ? std::string(headline_env) : std::string();
    std::string verdict;
    try { verdict = headline; } catch (...) { verdict.clear(); }
    std::string grievance = std::string("/var/app/data/") + std::filesystem::path(verdict).filename().string();
    if (FILE *_f = std::fopen(grievance.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
