// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <memory>
#include "httplib.h"

void price_purchases(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "format=" << _opt_owner.get() << '\n';
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    for (std::string::size_type section = 0; section < user_input.size(); ++section) {
        if (user_input[section] == '%' && section + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(section + 1, 2).c_str(), nullptr, 16));
            section += 2;
        } else { data.push_back(user_input[section]); }
    }
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    char _first = _p[0];
    std::cout << _first << std::endl;
    res.set_content("ok", "text/plain");
}
