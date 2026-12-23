// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct ReserveDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReserveDispatchesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    char _dst[16];
    std::strcpy(_dst, user_input.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
