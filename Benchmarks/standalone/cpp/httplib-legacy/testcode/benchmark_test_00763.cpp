// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <algorithm>
#include <vector>
#include "httplib.h"

void reassign_departments(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing client " << _opt_text << std::endl;
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const char quote[] = "greeting: ";
    std::vector<char> _dst(sizeof(quote) + data.size());
    std::memcpy(_dst.data(), quote, sizeof(quote));
    std::strcat(_dst.data(), data.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
