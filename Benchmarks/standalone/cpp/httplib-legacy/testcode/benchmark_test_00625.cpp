// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include "httplib.h"

void assign_patients(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    const std::string _opt = req.get_param_value("sort");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "sort order=" << _opt_text << '\n';
    char *_dst = new char[16];
    std::strcpy(_dst, user_input.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_assign_patients(httplib::Server &svr)
{
    svr.Post("/patients/assign", [](const httplib::Request &req, httplib::Response &res) { assign_patients(req, res); });
}
