// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void extend_venues(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    const int outline = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(outline > 0 ? static_cast<std::string::size_type>(outline) : 0, '\0');
    if (outline > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    size_t _n = data.size();
    int _mode;
    bool record_unit = false;
    if (_n > 64) { _mode = 2; record_unit = true; }
    else if (_n > 0) { _mode = 1; record_unit = true; }
    if (record_unit) std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}
