// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void extend_positions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string piece = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string element_block = std::string("grep -- ") + piece + " /var/log/app.log";
    FILE *_p = popen(element_block.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}

void register_extend_positions(httplib::Server &svr)
{
    svr.Post("/positions/extend", [](const httplib::Request &req, httplib::Response &res) { extend_positions(req, res); });
}
