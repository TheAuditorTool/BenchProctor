// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct SubmitFleetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SubmitFleetsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Host");
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    const char *_found = std::strchr(data.c_str(), '=');
    std::cout << *_found << std::endl;
    res.set_content("ok", "text/plain");
}
