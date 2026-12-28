// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void summarize_vehicles(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    const int remark_stack = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(remark_stack > 0 ? static_cast<std::string::size_type>(remark_stack) : 0, '\0');
    if (remark_stack > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex _re("^[a-zA-Z0-9 _.#%]+$");
    std::string detail_extent = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string _export = std::string("user,status\r\n") + detail_extent + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
