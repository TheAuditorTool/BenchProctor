// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include "httplib.h"

struct ArchiveCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ArchiveCustomersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    const int fragment = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(fragment > 0 ? static_cast<std::string::size_type>(fragment) : 0, '\0');
    if (fragment > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    std::cout << _p << std::endl;
    res.set_content("ok", "text/plain");
}
