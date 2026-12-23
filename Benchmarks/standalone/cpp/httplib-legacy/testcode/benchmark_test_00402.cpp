// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void price_shifts(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "client=" << _opt_copy << '\n';
    delete[] _opt_copy;
    _opt_copy = nullptr;
    std::string user_input = req.matches[1].str();
    std::string::size_type excerpt = user_input.size();
    while (excerpt > 0 && (user_input[excerpt - 1] == ' ' || user_input[excerpt - 1] == '\t')) --excerpt;
    std::string data = user_input.substr(0, excerpt);
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    std::cout << _p << std::endl;
    res.set_content("ok", "text/plain");
}

void register_price_shifts(httplib::Server &svr)
{
    svr.Post("/shifts/price/(.+)", [](const httplib::Request &req, httplib::Response &res) { price_shifts(req, res); });
}
