// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void prioritize_prices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    const std::string _opt = req.get_header_value("Accept-Language");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "locale: " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    char *_p = new char[user_input.size() + 1];
    std::strcpy(_p, user_input.c_str());
    if (std::strchr(_p, ';') != nullptr) return;
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}

void register_prioritize_prices(httplib::Server &svr)
{
    svr.Post("/prices/prioritize", [](const httplib::Request &req, httplib::Response &res) { prioritize_prices(req, res); });
}
