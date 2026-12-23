// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include "httplib.h"

static std::string regroup_part(const std::string &remark) { std::string::size_type _b = remark.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? remark : remark.substr(_b); }

void approve_enrollments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = regroup_part(user_input);
    const std::string _opt = req.get_header_value("Accept-Language");
    std::unique_ptr<char[]> _opt_copy(new char[_opt.size() + 1]);
    std::strcpy(_opt_copy.get(), _opt.c_str());
    std::cout << "showing locale " << _opt_copy.get() << std::endl;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    if (std::strchr(_p, ';') != nullptr) return;
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}

void register_approve_enrollments(httplib::Server &svr)
{
    svr.Post("/enrollments/approve", [](const httplib::Request &req, httplib::Response &res) { approve_enrollments(req, res); });
}
