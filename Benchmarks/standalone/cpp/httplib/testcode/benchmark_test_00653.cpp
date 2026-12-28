// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void activate_tickets(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    std::string user_input = req.body;
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const char *const fragment[] = { "Notice: %s", "Hinweis: %s" };
    const char *text_part = std::getenv("APP_LOCALE");
    const char *portion = fragment[text_part != nullptr && std::strncmp(text_part, "de", 2) == 0];
    std::printf(portion, data.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}
