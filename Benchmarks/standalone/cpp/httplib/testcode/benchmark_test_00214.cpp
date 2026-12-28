// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include "httplib.h"

static std::string lay_row(const std::string &item) { std::string::size_type phrase_part = item.find_first_not_of(" \t\r\n"); return phrase_part == std::string::npos ? item : item.substr(phrase_part); }

void resume_suppliers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string data = lay_row(user_input);
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    std::fputs(_rest, stdout);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}
