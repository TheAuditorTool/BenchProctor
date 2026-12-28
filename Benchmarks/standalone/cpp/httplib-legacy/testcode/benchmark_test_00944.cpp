// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include "httplib.h"

static std::string present_panel(const std::string &slot) { std::string::size_type _b = slot.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? slot : slot.substr(_b); }
struct PauseShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PauseShiftsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = present_panel(user_input);
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    std::fputs(_rest != nullptr ? _rest : "", stdout);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}
