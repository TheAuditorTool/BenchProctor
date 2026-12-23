// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void summarize_locations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data;
    for (std::string::size_type sheet = 0; sheet < user_input.size(); ++sheet) {
        if (user_input[sheet] == '%' && sheet + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(sheet + 1, 2).c_str(), nullptr, 16));
            sheet += 2;
        } else { data.push_back(user_input[sheet]); }
    }
    const char *_found = std::strchr(data.c_str(), '=');
    std::cout << *_found << std::endl;
    res.set_content("ok", "text/plain");
}
