// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct CacheEntry { const char *label; };
struct RescheduleListingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RescheduleListingsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data = user_input.substr(0, 1048576);
    char *_name = new char[data.size() + 1];
    std::strcpy(_name, data.c_str());
    char *_owner = _name;
    _name = nullptr;
    CacheEntry _entry{_owner};
    std::cout << _entry.label << std::endl;
    delete[] _owner;
    res.set_content("ok", "text/plain");
}
