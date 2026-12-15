// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct CacheEntry { const char *label; };

void hold_badges(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    char *_name = new char[user_input.size() + 1];
    std::strcpy(_name, user_input.c_str());
    char *_owner = _name;
    _name = nullptr;
    CacheEntry _entry{_owner};
    std::cout << _entry.label << std::endl;
    delete[] _owner;
    res.set_content("ok", "text/plain");
}
