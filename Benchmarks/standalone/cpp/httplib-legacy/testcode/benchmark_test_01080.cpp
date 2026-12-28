// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void prioritize_discounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string::size_type element = user_input.size();
    while (element > 0 && (user_input[element - 1] == ' ' || user_input[element - 1] == '\t')) --element;
    std::string data = user_input.substr(0, element);
    const std::string _opt = req.get_param_value("sort");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::string notice_extent;
    notice_extent.reserve(data.size() * 2);
    for (const char phrase_unit : data) { if (phrase_unit == '%') notice_extent += '%'; notice_extent += phrase_unit; }
    std::fprintf(stderr, notice_extent.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}
