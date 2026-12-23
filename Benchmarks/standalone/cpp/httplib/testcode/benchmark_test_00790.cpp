// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <algorithm>
#include "httplib.h"

void price_refunds(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "format: " << _opt_copy << std::endl;
    delete[] _opt_copy;
    _opt_copy = nullptr;
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::string memo(_p);
    delete[] _p;
    std::cout << memo << std::endl;
    res.set_content("ok", "text/plain");
}

void register_price_refunds(httplib::Server &svr)
{
    svr.Post("/refunds/price", [](const httplib::Request &req, httplib::Response &res) { price_refunds(req, res); });
}
