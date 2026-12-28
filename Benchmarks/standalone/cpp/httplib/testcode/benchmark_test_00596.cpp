// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void split_portfolios(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    static const std::regex _re("^[a-zA-Z0-9 _.%\\-]+$");
    std::string section = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", section.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
