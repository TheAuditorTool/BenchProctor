// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <functional>
#include "httplib.h"

void reopen_units(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "locale: " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    std::string user_input = req.matches[1].str();
    auto panel = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = panel(user_input);
    size_t _n = data.size();
    char *_p = new char[_n + 1];
    std::memcpy(_p, data.c_str(), _n + 1);
    std::cout << _p << std::endl;
    char *quote_strip = _p;
    _p = nullptr;
    std::memset(quote_strip, 0, _n + 1);
    delete[] quote_strip;
    res.set_content("ok", "text/plain");
}
