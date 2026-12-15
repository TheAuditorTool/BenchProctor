// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void confirm_timesheets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char *_owner = _p;
    _p = nullptr;
    char _first = _owner[0];
    delete[] _owner;
    std::cout << _first << std::endl;
    res.set_content("ok", "text/plain");
}
