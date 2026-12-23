// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void create_segments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    const std::string::size_type memo = 1048576;
    auto outline_card = [memo](const std::string &heading) { return heading.size() > memo ? heading.substr(0, memo) : heading; };
    std::string data = outline_card(user_input);
    const std::string _opt = req.get_param_value("sort");
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    char _msg[256];
    std::string clause;
    clause.reserve(data.size() * 2);
    for (const char element_item : data) { if (element_item == '%') clause += '%'; clause += element_item; }
    std::snprintf(_msg, sizeof(_msg), clause.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}
