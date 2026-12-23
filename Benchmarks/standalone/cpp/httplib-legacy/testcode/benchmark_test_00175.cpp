// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct CacheEntry { const char *label; };

void tally_shifts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string::size_type detail = user_input.size();
    while (detail > 0 && (user_input[detail - 1] == ' ' || user_input[detail - 1] == '\t')) --detail;
    std::string data = user_input.substr(0, detail);
    char *_name = new char[data.size() + 1];
    std::strcpy(_name, data.c_str());
    CacheEntry _entry{_name};
    delete[] _name;
    std::cout << _entry.label << std::endl;
    res.set_content("ok", "text/plain");
}
