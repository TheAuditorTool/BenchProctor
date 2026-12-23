// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct CacheEntry { const char *label; };

void suspend_listings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    const std::string _opt = req.get_header_value("X-Client-Id");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "client=" << _opt_copy << '\n';
    delete[] _opt_copy;
    _opt_copy = nullptr;
    char *_name = new char[data.size() + 1];
    std::strcpy(_name, data.c_str());
    CacheEntry _entry{_name};
    std::cout << _entry.label << std::endl;
    delete[] _name;
    res.set_content("ok", "text/plain");
}

void register_suspend_listings(httplib::Server &svr)
{
    svr.Post("/listings/suspend", [](const httplib::Request &req, httplib::Response &res) { suspend_listings(req, res); });
}
