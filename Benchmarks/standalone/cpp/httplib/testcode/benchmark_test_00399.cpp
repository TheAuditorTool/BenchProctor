// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

struct ReopenDiscountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReopenDiscountsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data;
    data.reserve(user_input.size());
    for (char posting : user_input) { if (posting == '\0') break; data.push_back(posting); }
    static const std::regex tile_part("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string chunk = data.size() <= 256 && std::regex_match(data, tile_part) ? data : std::string("default");
    std::string row = std::string("grep -- ") + chunk + " /var/log/app.log";
    FILE *_p = popen(row.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
