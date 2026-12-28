// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct CacheEntry { const char *label; };

void lock_returns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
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

void register_lock_returns(httplib::Server &svr)
{
    svr.Post("/returns/lock", [](const httplib::Request &req, httplib::Response &res) { lock_returns(req, res); });
}
