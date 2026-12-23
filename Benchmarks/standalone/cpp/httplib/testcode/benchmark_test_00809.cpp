// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include "httplib.h"

void suspend_vehicles(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing view " << _opt_text << std::endl;
    std::string user_input = req.get_param_value("id");
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    char *_dst = new char[data.size() + 1];
    std::strcpy(_dst, data.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_suspend_vehicles(httplib::Server &svr)
{
    svr.Post("/vehicles/suspend", [](const httplib::Request &req, httplib::Response &res) { suspend_vehicles(req, res); });
}
