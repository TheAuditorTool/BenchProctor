// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void merge_leads(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex paragraph("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string tile_field = std::regex_replace(data.substr(0, 1024), paragraph, std::string("****"));
    std::cerr << "login attempt user=" << tile_field << std::endl;
    res.set_content("ok", "text/plain");
}
