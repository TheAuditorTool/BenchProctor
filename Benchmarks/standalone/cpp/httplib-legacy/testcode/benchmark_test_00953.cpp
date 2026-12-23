// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct DuplicateVendorsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DuplicateVendorsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    char _dst[16];
    std::snprintf(_dst, sizeof(_dst), "%s", user_input.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
