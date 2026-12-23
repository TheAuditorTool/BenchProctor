// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include "httplib.h"

struct RescheduleBidsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RescheduleBidsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    const int detail = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(detail > 0 ? static_cast<std::string::size_type>(detail) : 0, '\0');
    if (detail > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::tm section_panel = {};
    const char *outline = strptime(data.c_str(), "%Y-%m-%d", &section_panel);
    std::fputs(outline, stdout);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}
