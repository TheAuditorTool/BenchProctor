// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

static std::string convert_strip(const std::string &note) { std::string::size_type _b = note.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? note : note.substr(_b); }
struct ApproveDriversHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ApproveDriversHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("lang");
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    std::string user_input = req.get_header_value("Cookie");
    std::string data = convert_strip(user_input);
    std::printf(data.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}
