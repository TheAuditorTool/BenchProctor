// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include "httplib.h"

struct ResumeFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ResumeFacilitiesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    for (std::string::size_type content = 0; content < user_input.size(); ++content) {
        if (user_input[content] == '%' && content + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(content + 1, 2).c_str(), nullptr, 16));
            content += 2;
        } else { data.push_back(user_input[content]); }
    }
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), data.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}
