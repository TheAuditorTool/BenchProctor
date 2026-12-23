// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include "httplib.h"

void merge_loans(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    std::string user_input = req.get_header_value("User-Agent");
    const std::vector<std::string> extent = {user_input, std::string()};
    const auto row_page = std::find_if(extent.begin(), extent.end(), [](const std::string &note) { return !note.empty(); });
    std::string data = row_page != extent.end() ? *row_page : std::string();
    char _msg[256];
    static const char *const detail[] = { "Notice: %s", "Hinweis: %s" };
    const char *page = std::getenv("APP_LOCALE");
    const char *portion_card = detail[page != nullptr && std::strncmp(page, "de", 2) == 0];
    std::snprintf(_msg, sizeof(_msg), portion_card, data.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}
