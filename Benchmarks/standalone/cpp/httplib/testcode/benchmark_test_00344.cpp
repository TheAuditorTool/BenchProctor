// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <cctype>
#include "httplib.h"

void archive_deliveries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    for (std::string::size_type remark = 0; remark < user_input.size(); ++remark) {
        if (user_input[remark] == '%' && remark + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(remark + 1, 2).c_str(), nullptr, 16));
            remark += 2;
        } else { data.push_back(user_input[remark]); }
    }
    srand48(static_cast<long>(std::time(nullptr)));
    long _token = static_cast<long>(drand48() * 1000000.0);
    char _hex[17];
    std::snprintf(_hex, sizeof(_hex), "%016llx", static_cast<unsigned long long>(_token));
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _hex << std::endl;
    res.set_content("ok", "text/plain");
}
