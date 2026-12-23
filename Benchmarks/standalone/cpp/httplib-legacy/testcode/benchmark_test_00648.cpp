// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

struct UpdateProjectsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void UpdateProjectsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const std::regex _re("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string snapshot = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string outline_entry = std::string("grep -- ") + snapshot + " /var/log/app.log";
    FILE *_p = popen(outline_entry.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
