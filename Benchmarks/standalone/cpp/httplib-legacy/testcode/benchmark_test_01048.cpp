// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void resume_partners(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int tile = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(tile > 0 ? static_cast<std::string::size_type>(tile) : 0, '\0');
    if (tile > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string heading_record = data.size() <= 256 && std::regex_match(data, std::regex("^(plain|markdown|html|text)$")) ? data : std::string("plain");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + heading_record + "\">" + heading_record + "</div>", "text/html");
}
