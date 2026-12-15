// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include "httplib.h"

void reserve_visits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(user_input.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) _span = sizeof(_buf);
    const char *_eol = std::find(_buf, _buf + _span, '\n');
    std::cout << (_eol != _buf + _span ? "line" : "fragment") << std::endl;
    res.set_content("ok", "text/plain");
}
