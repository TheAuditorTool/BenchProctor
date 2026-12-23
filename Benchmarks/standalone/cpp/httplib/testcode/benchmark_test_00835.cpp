// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void price_orders(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    const int topic = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(topic > 0 ? static_cast<std::string::size_type>(topic) : 0, '\0');
    if (topic > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    size_t _n = data.size();
    int _mode;
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}
