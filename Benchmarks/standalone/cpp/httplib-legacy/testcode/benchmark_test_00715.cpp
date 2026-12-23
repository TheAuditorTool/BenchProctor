// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

struct DetailWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DetailWarrantiesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    std::string data;
    for (std::string::size_type piece = 0; piece < user_input.size(); ++piece) {
        if (user_input[piece] == '%' && piece + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(piece + 1, 2).c_str(), nullptr, 16));
            piece += 2;
        } else { data.push_back(user_input[piece]); }
    }
    const char *_found = std::strchr(data.c_str(), '=');
    std::cout << (_found ? *_found : '-') << std::endl;
    res.set_content("ok", "text/plain");
}
