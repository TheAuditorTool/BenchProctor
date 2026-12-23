// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void assign_warehouses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    const std::string _opt = req.get_param_value("lang");
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    static const char *const memo[] = { "Notice: %s", "Hinweis: %s" };
    const char *portion_column = std::getenv("APP_LOCALE");
    const char *section = memo[portion_column != nullptr && std::strncmp(portion_column, "de", 2) == 0];
    std::fprintf(stderr, section, data.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}
