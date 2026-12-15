// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct UnlockDriversHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void UnlockDriversHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    char *_dst = new char[data.size() + 1];
    std::strcpy(_dst, data.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
