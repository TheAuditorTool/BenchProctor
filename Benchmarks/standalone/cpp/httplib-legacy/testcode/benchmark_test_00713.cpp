// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <functional>
#include "httplib.h"

struct CacheEntry { const char *label; };
struct LockPickupsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void LockPickupsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    auto tile = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = tile(user_input);
    char *_name = new char[data.size() + 1];
    std::strcpy(_name, data.c_str());
    CacheEntry _entry{_name};
    std::cout << _entry.label << std::endl;
    delete[] _name;
    res.set_content("ok", "text/plain");
}
