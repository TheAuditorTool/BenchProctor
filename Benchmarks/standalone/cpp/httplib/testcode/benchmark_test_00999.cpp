// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void unlock_suppliers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::string::size_type fragment = 1048576;
    auto detail_extent = [fragment](const std::string &outline) { return outline.size() > fragment ? outline.substr(0, fragment) : outline; };
    std::string data = detail_extent(user_input);
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    char _first = _p[0];
    std::cout << _first << std::endl;
    res.set_content("ok", "text/plain");
}
