// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct SummarizeSeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SummarizeSeasonsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data = !user_input.empty() ? user_input : std::string();
    char _dst[16];
    std::strcpy(_dst, data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
