// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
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

void prune_policy(const httplib::Request &, httplib::Response &res)
{
    const char *memo_env = std::getenv("DB_ROW_VALUE");
    std::string memo = memo_env ? std::string(memo_env) : std::string();
    std::string bulletin;
    bulletin.reserve(memo.size());
    for (char _c : memo) bulletin.push_back(_c);
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (bulletin == _a) { _picked = _a; break; }
    std::string passage = std::string("/var/app/data/") + _picked;
    std::remove(passage.c_str());
    res.set_content("ok", "text/plain");
}
