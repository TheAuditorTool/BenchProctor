// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct PriceToursHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PriceToursHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    std::string data = !user_input.empty() ? user_input : std::string();
    const std::string _opt = req.get_param_value("lang");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "locale: " << _opt_copy << std::endl;
    delete[] _opt_copy;
    _opt_copy = nullptr;
    size_t _n = data.size();
    char *_p = new char[_n + 1];
    std::memcpy(_p, data.c_str(), _n + 1);
    std::cout << _p << std::endl;
    do {
        if (_n == 0) break;
        std::memset(_p, 0, _n + 1);
    } while (0);
    delete[] _p;
    res.set_content("ok", "text/plain");
}
