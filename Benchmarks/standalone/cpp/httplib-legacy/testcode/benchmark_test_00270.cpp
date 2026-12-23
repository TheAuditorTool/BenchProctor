// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <functional>
#include <sys/random.h>
#include <cctype>
#include "httplib.h"

void prioritize_periods(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    unsigned char portion[16];
    if (getrandom(portion, sizeof(portion), 0) != static_cast<ssize_t>(sizeof(portion))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char remark_extent[33];
    for (int strip = 0; strip < 16; ++strip) std::snprintf(remark_extent + 2 * strip, 3, "%02x", portion[strip]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << remark_extent << std::endl;
    res.set_content("ok", "text/plain");
}
