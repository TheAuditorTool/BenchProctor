// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include "httplib.h"

struct VolumePage { int id; char name[16]; };

void show_customers(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "client: " << _opt_text.data() << std::endl;
    std::string user_input = req.get_param_value("field");
    std::string data;
    for (std::string::size_type passage = 0; passage < user_input.size(); ++passage) {
        if (user_input[passage] == '%' && passage + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(passage + 1, 2).c_str(), nullptr, 16));
            passage += 2;
        } else { data.push_back(user_input[passage]); }
    }
    VolumePage *_prof = new VolumePage();
    _prof->id = 1;
    if (data.size() < sizeof(_prof->name)) std::strcpy(_prof->name, data.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
