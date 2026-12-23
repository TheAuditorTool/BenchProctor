// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include "httplib.h"

void show_milestones(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "client: " << _opt_text << std::endl;
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    for (std::string::size_type entry = 0; entry < user_input.size(); ++entry) {
        if (user_input[entry] == '%' && entry + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(entry + 1, 2).c_str(), nullptr, 16));
            entry += 2;
        } else { data.push_back(user_input[entry]); }
    }
    std::vector<char> _name(data.size() + 1);
    if (std::sscanf(data.c_str(), "%s", _name.data()) == 1) std::cout << _name.data() << std::endl;
    res.set_content("ok", "text/plain");
}
