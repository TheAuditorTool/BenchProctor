// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void unlock_devices(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "client: " << _opt_text << std::endl;
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    for (std::string::size_type snapshot = 0; snapshot < user_input.size(); ++snapshot) {
        if (user_input[snapshot] == '%' && snapshot + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(snapshot + 1, 2).c_str(), nullptr, 16));
            snapshot += 2;
        } else { data.push_back(user_input[snapshot]); }
    }
    char _name[16] = "";
    if (std::sscanf(data.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}
