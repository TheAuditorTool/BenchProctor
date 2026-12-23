// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

struct PublishPackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PublishPackagesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    for (std::string::size_type element = 0; element < user_input.size(); ++element) {
        if (user_input[element] == '%' && element + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(element + 1, 2).c_str(), nullptr, 16));
            element += 2;
        } else { data.push_back(user_input[element]); }
    }
    char *_dst = new char[16];
    if (data.size() < 16) std::strcpy(_dst, data.c_str());
    else _dst[0] = '\0';
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
