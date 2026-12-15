// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void show_budgets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = cpp_own(user_input);
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char _first = _p[0];
    delete[] _p;
    std::cout << _first << std::endl;
    res.set_content("ok", "text/plain");
}
