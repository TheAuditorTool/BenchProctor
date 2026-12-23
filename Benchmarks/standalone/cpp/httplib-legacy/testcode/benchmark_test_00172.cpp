// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <map>
#include "httplib.h"

void approve_payouts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    const std::map<std::string, std::string> part = {{"value", user_input}};
    const auto page_strip = part.find("value");
    std::string data = page_strip != part.end() ? page_strip->second : std::string();
    const std::string _opt = req.get_header_value("X-Client-Id");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing client " << _opt_text << std::endl;
    char _dst[16];
    size_t _n = data.size();
    if (_n >= sizeof(_dst)) _n = sizeof(_dst) - 1;
    std::memcpy(_dst, data.c_str(), _n);
    _dst[_n] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
