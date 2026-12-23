// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct ReopenLoansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReopenLoansHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data;
    if (!user_input.empty()) data = user_input;
    const char *_found = std::strchr(data.c_str(), '=');
    if (_found) std::cout << *_found << std::endl;
    res.set_content("ok", "text/plain");
}
