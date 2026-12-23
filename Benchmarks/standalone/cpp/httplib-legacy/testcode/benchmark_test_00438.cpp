// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include "httplib.h"

void create_forecasts(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "locale: " << _opt_text.data() << std::endl;
    std::string user_input = req.get_param_value("id");
    std::string data;
    for (std::string::size_type notice = 0; notice < user_input.size(); ++notice) {
        if (user_input[notice] == '%' && notice + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(notice + 1, 2).c_str(), nullptr, 16));
            notice += 2;
        } else { data.push_back(user_input[notice]); }
    }
    char *_dst = new char[data.size() + 1];
    std::strcpy(_dst, data.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
