// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

void batch_purchases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data;
    for (std::string::size_type part = 0; part < user_input.size(); ++part) {
        if (user_input[part] == '%' && part + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(part + 1, 2).c_str(), nullptr, 16));
            part += 2;
        } else { data.push_back(user_input[part]); }
    }
    char _name[16] = "";
    if (std::sscanf(data.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}
