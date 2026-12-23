// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include "httplib.h"

struct RateReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RateReturnsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    std::string data;
    for (std::string::size_type field = 0; field < user_input.size(); ++field) {
        if (user_input[field] == '%' && field + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(field + 1, 2).c_str(), nullptr, 16));
            field += 2;
        } else { data.push_back(user_input[field]); }
    }
    char *_dst = new char[32];
    std::sprintf(_dst, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
