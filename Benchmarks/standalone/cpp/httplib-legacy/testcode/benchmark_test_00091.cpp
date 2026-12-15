// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void reserve_clinics(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    std::string data = user_input.substr(0, 1048576);
    const char *_sep = std::strstr(data.c_str(), "://");
    std::putchar(_sep ? _sep[3] : '?');
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}
