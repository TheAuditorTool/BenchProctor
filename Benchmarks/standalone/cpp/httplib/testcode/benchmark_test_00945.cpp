// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void schedule_leads(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data = !user_input.empty() ? user_input : std::string();
    char _dst[16];
    std::string::size_type _w = data.copy(_dst, sizeof(_dst) - 1);
    _dst[_w] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
