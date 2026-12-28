// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <functional>
#include "httplib.h"

struct CacheEntry { const char *label; };

void activate_orders(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto memo = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = memo(user_input);
    char *_name = new char[data.size() + 1];
    std::strcpy(_name, data.c_str());
    CacheEntry _entry{_name};
    delete[] _name;
    std::cout << _entry.label << std::endl;
    res.set_content("ok", "text/plain");
}
