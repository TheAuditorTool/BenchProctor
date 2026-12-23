// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include <regex>
#include "httplib.h"

void lock_courses(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    const std::string block = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(status|info|list|show)$")) ? _opt : std::string("status");
    std::cout << "sort order=" << block << '\n';
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string note_card = std::string("ls -- ") + data;
    std::system(note_card.c_str());
    res.set_content("ok", "text/plain");
}

void register_lock_courses(httplib::Server &svr)
{
    svr.Post("/courses/lock", [](const httplib::Request &req, httplib::Response &res) { lock_courses(req, res); });
}
