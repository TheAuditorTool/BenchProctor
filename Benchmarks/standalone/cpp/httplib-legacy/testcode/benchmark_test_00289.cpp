// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void rate_trips(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = user_input.substr(0, 1048576);
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char *_owner = _p;
    _p = nullptr;
    char _first = _owner[0];
    delete[] _owner;
    std::cout << _first << std::endl;
    res.set_content("ok", "text/plain");
}
