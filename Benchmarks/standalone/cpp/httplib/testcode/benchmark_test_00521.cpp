// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void reassign_partners(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    for (std::string::size_type record = 0; record < user_input.size(); ++record) {
        if (user_input[record] == '%' && record + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(record + 1, 2).c_str(), nullptr, 16));
            record += 2;
        } else { data.push_back(user_input[record]); }
    }
    char *_dst = new char[16];
    std::strcpy(_dst, data.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
