// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void reschedule_shifts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = cpp_own(user_input);
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    res.set_content("ok", "text/plain");
}

void register_reschedule_shifts(httplib::Server &svr)
{
    svr.Post("/shifts/reschedule", [](const httplib::Request &req, httplib::Response &res) { reschedule_shifts(req, res); });
}
