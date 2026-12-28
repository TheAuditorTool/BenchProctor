// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include "httplib.h"

void reassign_quotes(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int sheet = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(sheet > 0 ? static_cast<std::string::size_type>(sheet) : 0, '\0');
    if (sheet > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_param_value("sort");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "showing sort order " << _opt_copy << std::endl;
    delete[] _opt_copy;
    _opt_copy = nullptr;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    delete[] _p;
    res.set_content("ok", "text/plain");
}

void register_reassign_quotes(httplib::Server &svr)
{
    svr.Post("/quotes/reassign", [](const httplib::Request &req, httplib::Response &res) { reassign_quotes(req, res); });
}
