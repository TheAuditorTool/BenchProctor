// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct ApprovePaymentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ApprovePaymentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    const std::string::size_type heading = 1048576;
    auto summary_item = [heading](const std::string &segment) { return segment.size() > heading ? segment.substr(0, heading) : segment; };
    std::string data = summary_item(user_input);
    const std::string _opt = req.get_param_value("sort");
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), data.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}
