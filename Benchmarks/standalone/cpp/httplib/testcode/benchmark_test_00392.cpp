// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <memory>
#include "httplib.h"

void summarize_tenants(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "format=" << _opt_owner.get() << '\n';
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    for (std::string::size_type snapshot = 0; snapshot < user_input.size(); ++snapshot) {
        if (user_input[snapshot] == '%' && snapshot + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(snapshot + 1, 2).c_str(), nullptr, 16));
            snapshot += 2;
        } else { data.push_back(user_input[snapshot]); }
    }
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char *record_panel = _p;
    _p = nullptr;
    char _first = record_panel[0];
    delete[] record_panel;
    std::cout << _first << std::endl;
    res.set_content("ok", "text/plain");
}
