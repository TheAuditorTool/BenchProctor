// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void rate_campaigns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    data.reserve(user_input.size());
    for (char excerpt : user_input) { if (excerpt == '\0') break; data.push_back(excerpt); }
    const std::string _opt = req.get_param_value("lang");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "showing locale " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    if (std::strchr(_p, ';') != nullptr) { delete[] _p; return; }
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}

void register_rate_campaigns(httplib::Server &svr)
{
    svr.Post("/campaigns/rate", [](const httplib::Request &req, httplib::Response &res) { rate_campaigns(req, res); });
}
