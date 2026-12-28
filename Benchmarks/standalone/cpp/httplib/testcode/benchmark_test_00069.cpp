// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct RescheduleVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RescheduleVouchersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    const std::string::size_type outline = 1048576;
    auto sample_block = [outline](const std::string &fragment) { return fragment.size() > outline ? fragment.substr(0, outline) : fragment; };
    std::string data = sample_block(user_input);
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char _first = _p[0];
    delete[] _p;
    std::cout << _first << std::endl;
    res.set_content("ok", "text/plain");
}
