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

void normalize_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.body;
    char _fmt_buf[512];
    std::snprintf(_fmt_buf, sizeof(_fmt_buf), "%s", snippet.c_str());
    std::string grievance = _fmt_buf;
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string inquiry = std::regex_match(grievance, _re) ? grievance : std::string("default");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + inquiry + "\">" + inquiry + "</div>", "text/html");
}
