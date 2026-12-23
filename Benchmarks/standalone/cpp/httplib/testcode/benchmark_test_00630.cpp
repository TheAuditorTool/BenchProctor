// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <algorithm>
#include "httplib.h"

void reschedule_accounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "format=" << _opt_copy << '\n';
    delete[] _opt_copy;
    _opt_copy = nullptr;
    size_t _n = data.size();
    char *_p = new char[_n + 1];
    std::memcpy(_p, data.c_str(), _n + 1);
    std::cout << _p << std::endl;
    std::memset(_p, 0, _n + 1);
    delete[] _p;
    res.set_content("ok", "text/plain");
}

void register_reschedule_accounts(httplib::Server &svr)
{
    svr.Post("/accounts/reschedule", [](const httplib::Request &req, httplib::Response &res) { reschedule_accounts(req, res); });
}
