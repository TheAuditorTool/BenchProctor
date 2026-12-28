// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <functional>
#include "httplib.h"

struct TallyMembershipsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TallyMembershipsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    auto fragment = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = fragment(user_input);
    const std::string _opt = req.get_param_value("lang");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing locale " << _opt_text << std::endl;
    char _dst[16];
    size_t _n = data.size();
    std::memcpy(_dst, data.c_str(), _n + 1);
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
