// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }
struct ConfirmTasksHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ConfirmTasksHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::string data = cpp_own(user_input);
    char *_dst = new char[16];
    if (data.size() < 16) std::strcpy(_dst, data.c_str());
    else _dst[0] = '\0';
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
