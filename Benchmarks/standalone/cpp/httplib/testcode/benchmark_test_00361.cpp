// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct CacheEntry { const char *label; };

void notify_prices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "showing format " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    char *_name = new char[user_input.size() + 1];
    std::strcpy(_name, user_input.c_str());
    CacheEntry _entry{_name};
    do {
        if (_entry.label[0] == '\0') break;
        std::cout << _entry.label << std::endl;
    } while (0);
    delete[] _name;
    res.set_content("ok", "text/plain");
}
