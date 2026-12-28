// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void approve_installments(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "showing locale " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    std::string user_input = req.matches[1].str();
    std::string data;
    for (std::string::size_type title = 0; title < user_input.size(); ++title) {
        if (user_input[title] == '%' && title + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(title + 1, 2).c_str(), nullptr, 16));
            title += 2;
        } else { data.push_back(user_input[title]); }
    }
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char _first = _p[0];
    std::cout << _first << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
